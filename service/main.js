// Service of the Basalt extension for OpenChamber.
//
// Runs under the app's Node runtime on 127.0.0.1 and is reachable only through
// OpenChamber's proxy (bearer token from the environment). It reads the local
// Basalt server over HTTP, and the controls it offers are the ones the server
// itself exposes - POST /v1/load and /v1/unload with a model id, the same calls
// its own model picker makes - plus starting and stopping the background
// service that keeps `basalt serve` alive.
//
// Where Basalt lives: BASALT_DIR, else the default below. The HTTP address:
// BASALT_URL, else http://127.0.0.1:8080.
import http from 'node:http';
import os from 'node:os';
import { execFile, spawn } from 'node:child_process';
import { appendFile, copyFile, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const port = Number(process.env.OPENCHAMBER_SERVICE_PORT);
const token = process.env.OPENCHAMBER_SERVICE_TOKEN ?? '';
if (!port || !token) {
  console.error('OPENCHAMBER_SERVICE_PORT and OPENCHAMBER_SERVICE_TOKEN are required');
  process.exit(1);
}

// The host passes only a fixed whitelist of env names to services, so
// BASALT_DIR/BASALT_URL are also read from basalt.json in the service data dir.
let extConfig = {};
try {
  extConfig = JSON.parse(await readFile(path.join(process.env.OPENCHAMBER_SERVICE_DATA_DIR || '.', 'basalt.json'), 'utf8'));
} catch { /* no override file */ }

const DIR = process.env.BASALT_DIR || extConfig.basaltDir || 'E:\\AI\\Software\\Basalt';
const BASE = (process.env.BASALT_URL || extConfig.basaltUrl || 'http://127.0.0.1:8080').replace(/\/+$/, '');
const SERVICE_VBS = path.join(DIR, 'basalt-service.vbs');
const STOP_CMD = path.join(DIR, 'stop-basalt.cmd');
const SERVER_LOG = path.join(DIR, 'logs', 'server.log');
const SERVICE_LOG = path.join(DIR, 'logs', 'service.log');
const CONFIG_PATH = path.join(DIR, 'basalt_config.json');
const BIN_PATH = path.join(DIR, 'bin', 'basalt.exe');
const NOTES_PATH = path.join(DIR, 'models-notes.json');
const PANEL_SETTINGS_PATH = path.join(DIR, 'panel-settings.json');
const AUTO_SHUTDOWN_OPTIONS = [-1, 0, 15, 30, 60, 120, 240];

const readPanelSettings = async () => {
  try {
    const parsed = JSON.parse(await readFile(PANEL_SETTINGS_PATH, 'utf8'));
    const minutes = Number(parsed?.autoShutdownMinutes ?? 0);
    return { autoShutdownMinutes: AUTO_SHUTDOWN_OPTIONS.includes(minutes) ? minutes : 0 };
  } catch {
    return { autoShutdownMinutes: 0 };
  }
};

const writePanelSettings = async (settings) => {
  await writeFile(PANEL_SETTINGS_PATH, JSON.stringify(settings, null, 2) + '\n', 'utf8');
};

// Built-in short notes on the models set up here. A note saved from the panel is kept in
// models-notes.json and replaces the built-in one for that model id.
const DEFAULT_NOTES = {
  qwen4: {
    summary: 'Qwen4-35B-A3B (Qwen4-Exp architecture): 40 layers, 256 experts top-8, about 3B active; NVFP4 pack with the DFlash 2 drafter.',
    pros: 'Fast on this card (130-220 tok/s measured); the pack Basalt measures quality on (KLD 0.071 vs BF16); tools, images and video; 128k context on 1.5 GiB of KV; fits 16 GB as 10 GB VRAM + 9.5 GB RAM.',
    cons: 'Experts that do not fit VRAM run from RAM, so it is slower than on a 32 GB card; only 128k of the 1M native context is configured here.',
    best: 'The default daily driver: coding agent, tool calls, chat, documents, questions about images.',
  },
  'qwen4-unbound': {
    summary: 'Community repack of Qwen4-35B-A3B with refusals toned down (Unbound) and a higher-precision Q8_0 n-gram table; 41.6 GiB.',
    pros: 'Same architecture and speed as qwen4; answers where the stock model declines; PLE table in Q8_0 is a bit more precise; set to 256k context with nvfp4 KV.',
    cons: 'Community pack, not quality-measured by Basalt; bigger file and more RAM for the table; answers without the stock safety refusals, your call; only one model at a time on 16 GB.',
    best: 'When the stock Qwen4 refuses a request; otherwise the same jobs as qwen4.',
  },
  'qwen-next': {
    summary: 'Qwen3.8-Flash-Next (the big local flagship), Uncensored repack: NVFP4 experts with Q8_0 dense layers (DQ8: more accurate, slower than DQ6_K).',
    pros: 'The strongest model in this setup; 262k native context (more with YaRN); MTP drafter; vision and video; uncensored.',
    cons: '123 GiB: on 16 GB of VRAM most experts need system RAM or the disk - about 115 GiB of free RAM. This machine has ~80 GiB free and no page file, so it will be very slow or refuse to load. DQ8 is slower than DQ6_K.',
    best: 'Hard reasoning and long documents when speed does not matter - after freeing RAM or adding a page file.',
  },
  'nemochonk-nano': {
    summary: 'Mistral 5 Nano Preview (95B MoE, about 7B active), Uncensored pack: MXFP4 experts, MXFP8 projections, depth-3 MTP drafter; 55 GiB.',
    pros: 'A 95B-class model with only ~7B active and MTP drafting; reasoning effort low/high/max; uncensored; KV fp8 or int8.',
    cons: '55 GiB: the card holds only a fraction of the experts, about 47 GiB of them work from RAM; vision is in the pack but not enabled; the pack is experimental (mistral5 support).',
    best: 'Deep reasoning and writing when the Qwen models are not enough; slower than Qwen4.',
  },
  'muse-glimmer': {
    summary: 'Meta Muse Glimmer 1.5 30B, dense 52 layers, NVFP4 as released, with the DFlash 2 drafter: text, images, video, tools; 17.98 GiB.',
    pros: 'Dense 30B quality (KLD 0.049 vs BF16); 14.6 GiB of weights fit the card; Meta own NVFP4 rounding; supports kv nvfp4; needs Basalt 0.10.0+.',
    cons: 'Dense: every token reads all weights, so decode is slower than the A3B Qwen4; 14.6 GiB of weights leave little VRAM for KV and images.',
    best: 'Quality answers about text, images and video at moderate speed; a second opinion next to qwen4.',
  },
};

const readNoteStore = async () => {
  try {
    const parsed = JSON.parse(await readFile(NOTES_PATH, 'utf8'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

const writeNoteStore = async (store) => {
  await writeFile(NOTES_PATH, JSON.stringify(store, null, 2) + '\n', 'utf8');
};

const cleanNote = (input) => {
  if (!input || typeof input !== 'object') return null;
  const pick = (key) => (typeof input[key] === 'string' ? input[key].trim().slice(0, 900) : '');
  const note = { summary: pick('summary'), pros: pick('pros'), cons: pick('cons'), best: pick('best') };
  return note.summary || note.pros || note.cons || note.best ? note : null;
};

const noteFor = (store, id) => {
  const custom = cleanNote(store[id]);
  if (custom) return { ...custom, custom: true };
  const builtin = DEFAULT_NOTES[id];
  return builtin ? { ...builtin, custom: false } : null;
};

// The server reports its version once an engine has run; `basalt.exe --version` knows it
// even while every model is unloaded, so the panel always has something to show.
// It runs through cmd.exe, which is one of the executables the extension is allowed to start.
let binaryVersion;
const readBinaryVersion = () => new Promise((resolve) => {
  if (binaryVersion !== undefined) {
    resolve(binaryVersion);
    return;
  }
  execFile('cmd.exe', ['/d', '/c', BIN_PATH, '--version'], { timeout: 5000, windowsHide: true }, (error, stdout) => {
    if (error) {
      resolve(null);
      return;
    }
    const match = String(stdout).match(/\d+\.\d+\.\d+/);
    binaryVersion = match ? match[0] : null;
    resolve(binaryVersion);
  });
});
// The provider block the extension keeps in step with Basalt's own model list.
const OPENCODE_CONFIG = process.env.OPENCODE_CONFIG_PATH
  || path.join(os.homedir(), '.config', 'opencode', 'opencode.jsonc');

const json = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
};

const readBody = (req) => new Promise((resolve) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk.toString('utf8'); });
  req.on('end', () => {
    try { resolve(body ? JSON.parse(body) : {}); } catch { resolve(null); }
  });
});

/** One GET against Basalt; never throws. */
const get = async (endpoint, ms = 3000) => {
  try {
    const res = await fetch(BASE + endpoint, { signal: AbortSignal.timeout(ms) });
    const text = await res.text();
    let body = null;
    try { body = JSON.parse(text); } catch { /* not JSON */ }
    return { status: res.status, body };
  } catch (error) {
    return { status: 0, body: null, error: String(error?.message || error) };
  }
};

/** POST /v1/load or /v1/unload, naming the model the way the server's own picker does. */
const control = async (endpoint, model, ms) => {
  try {
    const res = await fetch(BASE + endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(model ? { model } : {}),
      signal: AbortSignal.timeout(ms),
    });
    const text = await res.text();
    let body = null;
    try { body = JSON.parse(text); } catch { /* not JSON */ }
    return { status: res.status, body };
  } catch (error) {
    return { status: 0, body: null, error: String(error?.message || error) };
  }
};

/** Text with `//` comments removed, strings left alone: enough to JSON.parse a config file. */
const stripComments = (text) => {
  let out = '';
  let inString = false;
  let escaped = false;
  let inLine = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    const next = text[i + 1];
    if (inLine) {
      if (c === '\n') { inLine = false; out += c; }
      continue;
    }
    if (inString) {
      out += c;
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; out += c; continue; }
    if (c === '/' && next === '/') { inLine = true; i += 1; continue; }
    out += c;
  }
  return out;
};

/** Index of the `}` closing the `{` at `open`, or -1; comments and strings are skipped. */
const findObjectEnd = (text, open) => {
  let depth = 0;
  let inString = false;
  let escaped = false;
  let inLine = false;
  for (let i = open; i < text.length; i += 1) {
    const c = text[i];
    const next = text[i + 1];
    if (inLine) { if (c === '\n') inLine = false; continue; }
    if (inString) {
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; continue; }
    if (c === '/' && next === '/') { inLine = true; i += 1; continue; }
    if (c === '{') depth += 1;
    else if (c === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
};

/** Ranges of the top-level objects inside the array that opens at `arrayOpen`. */
const topLevelObjects = (text, arrayOpen) => {
  const ranges = [];
  let depth = 0;
  let start = -1;
  let inString = false;
  let escaped = false;
  let inLine = false;
  for (let i = arrayOpen; i < text.length; i += 1) {
    const c = text[i];
    const next = text[i + 1];
    if (inLine) { if (c === '\n') inLine = false; continue; }
    if (inString) {
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; continue; }
    if (c === '/' && next === '/') { inLine = true; i += 1; continue; }
    if (c === '[') { depth += 1; continue; }
    if (c === ']') { depth -= 1; if (depth === 0) break; continue; }
    if (c === '{') { if (depth === 1) start = i; depth += 1; continue; }
    if (c === '}') {
      depth -= 1;
      if (depth === 1 && start >= 0) { ranges.push([start, i]); start = -1; }
      continue;
    }
  }
  return ranges;
};

/** The models of basalt_config.json and the context each one saves. */
const readBasaltConfig = async () => {
  try {
    const text = await readFile(CONFIG_PATH, 'utf8');
    const parsed = JSON.parse(stripComments(text));
    const models = Array.isArray(parsed?.models) ? parsed.models : [];
    const enriched = await Promise.all(models.map(async (entry) => {
      const base = {
        alias: entry.alias ?? null,
        model: entry.model ?? null,
        maxContext: Number(entry['max-context'] ?? 8192),
        kv: entry.kv ?? 'fp16',
        idleUnload: entry['idle-unload'] != null ? Number(entry['idle-unload']) : null,
        maxRunning: entry['max-running'] != null ? Number(entry['max-running']) : null,
        sizeBytes: null,
        exists: null,
        pendingDownload: false,
      };
      if (!entry.model) return base;
      try {
        const info = await stat(String(entry.model));
        base.sizeBytes = info.size;
        base.exists = true;
      } catch {
        base.exists = false;
        try {
          await stat(String(entry.model) + '.mdm.part');
          base.pendingDownload = true;
        } catch { /* no part file either */ }
      }
      return base;
    }));
    return { path: CONFIG_PATH, models: enriched, raw: text, error: null };
  } catch (error) {
    return { path: CONFIG_PATH, models: [], raw: null, error: String(error?.message || error) };
  }
};

/** Recent config backups next to basalt_config.json, newest first. */
const listBackups = async () => {
  try {
    const names = (await readdir(DIR)).filter((name) => /^basalt_config\.json\.bak/.test(name));
    const items = await Promise.all(names.map(async (name) => {
      try {
        const info = await stat(path.join(DIR, name));
        return { name, size: info.size, mtime: info.mtimeMs };
      } catch {
        return null;
      }
    }));
    return items.filter(Boolean).sort((a, b) => b.mtime - a.mtime).slice(0, 6);
  } catch {
    return [];
  }
};

const ACTIONS_LOG = path.join(DIR, 'logs', 'panel-actions.log');
const logAction = async (action, model, ok, message) => {
  try {
    const line = `${new Date().toISOString()} action=${action} model=${model ?? '-'} ok=${ok} ${String(message ?? '').replace(/\s+/g, ' ').slice(0, 160)}\n`;
    await appendFile(ACTIONS_LOG, line, 'utf8');
  } catch { /* logging must never break the action itself */ }
};

const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Writes `max-context` for one entry of `models`, leaving the rest of the file (comments included) alone. */
/** Writes one JSON setting (`max-context`, `kv`, ...) of a model entry, leaving the rest of the file alone. */
const setModelSetting = async (alias, key, literal) => {
  const config = await readBasaltConfig();
  if (config.error || !config.raw) {
    return { ok: false, message: `Could not read ${CONFIG_PATH}: ${config.error ?? 'no text'}` };
  }
  const text = config.raw;
  const modelsAt = text.indexOf('"models"');
  const arrayAt = modelsAt < 0 ? -1 : text.indexOf('[', modelsAt);
  if (arrayAt < 0) return { ok: false, message: 'No models array in basalt_config.json' };

  const target = topLevelObjects(text, arrayAt).find(([start, end]) => {
    const chunk = text.slice(start, end + 1);
    if (new RegExp(`"alias"\\s*:\\s*"${escapeRe(alias)}"`).test(chunk)) return true;
    return new RegExp(`"model"\\s*:\\s*"[^"]*[/\\\\]${escapeRe(alias)}\\.basalt"`).test(chunk);
  });
  if (!target) return { ok: false, message: `${alias} is not in basalt_config.json` };

  const [start, end] = target;
  const chunk = text.slice(start, end + 1);
  const keyRe = new RegExp(`"${escapeRe(key)}"\\s*:\\s*(?:"[^"]*"|\\d+)`);
  let updated;
  if (keyRe.test(chunk)) {
    updated = chunk.replace(keyRe, `"${key}": ${literal}`);
  } else if (/"alias"\s*:\s*"[^"]*"\s*,/.test(chunk)) {
    updated = chunk.replace(/"alias"\s*:\s*"[^"]*"\s*,/, (match) => `${match}\n      "${key}": ${literal},`);
  } else {
    return { ok: false, message: `The ${alias} entry has no alias to anchor the new setting` };
  }
  try {
    await copyFile(CONFIG_PATH, `${CONFIG_PATH}.bak-context`);
    await writeFile(CONFIG_PATH, text.slice(0, start) + updated + text.slice(end + 1), 'utf8');
  } catch (error) {
    return { ok: false, message: `Could not write ${CONFIG_PATH}: ${error?.message || error}` };
  }
  return { ok: true };
};

const setModelContext = async (alias, context) => {
  const saved = await setModelSetting(alias, 'max-context', String(context));
  if (!saved.ok) return saved;
  return { ok: true, context, message: `${alias}: max-context ${Math.round(context / 1024)}k saved \u2014 restart the server to apply` };
};

const setModelKv = async (alias, kv) => {
  const saved = await setModelSetting(alias, 'kv', JSON.stringify(kv));
  if (!saved.ok) return saved;
  return { ok: true, kv, message: `${alias}: kv ${kv} saved \u2014 restart the server to apply` };
};

/** KV formats each architecture accepts, from the Basalt docs. */
const allowedKvFor = (modelId) => {
  const id = String(modelId ?? '').toLowerCase();
  if (/nemochonk|mistral/.test(id)) return ['fp8', 'int8'];
  if (/glimmer/.test(id)) return ['fp16', 'int8', 'fp8', 'nvfp4'];
  return ['fp16', 'int8', 'nvfp4', 'q4_0', 'k8v4', 'k8v5'];
};

/** The models the OpenCode config lists under the `basalt` provider. */
const readOpenCode = async () => {
  try {
    const text = await readFile(OPENCODE_CONFIG, 'utf8');
    const parsed = JSON.parse(stripComments(text));
    const models = parsed?.providers?.basalt?.models;
    return {
      path: OPENCODE_CONFIG,
      ids: models && typeof models === 'object' ? Object.keys(models) : [],
      error: null,
    };
  } catch (error) {
    return { path: OPENCODE_CONFIG, ids: [], error: String(error?.message || error) };
  }
};

const modelEntry = (model) => {
  const context = Number(model?.meta?.n_ctx ?? 0) || 131072;
  const modalities = model?.architecture?.input_modalities;
  const input = Array.isArray(modalities) && modalities.includes('image') ? ['text', 'image'] : ['text'];
  return {
    name: `${model.id} (local)`,
    capabilities: { tools: true, input, output: ['text'] },
    limit: { context, output: 16384 },
    compatibility: { maxTokensField: 'max_tokens' },
  };
};

/**
 * Rewrites only `providers.basalt.models` in the OpenCode config: ids that are
 * still served keep their own fields, new ones get the defaults above, and the
 * ones the server no longer lists go away. Comments elsewhere survive.
 */
const syncOpenCode = async (models) => {
  let text;
  try {
    text = await readFile(OPENCODE_CONFIG, 'utf8');
  } catch (error) {
    return { ok: false, message: `Could not read ${OPENCODE_CONFIG}: ${error?.message || error}` };
  }
  const providerAt = text.indexOf('"basalt"');
  if (providerAt < 0) return { ok: false, message: 'The basalt provider is not in the OpenCode config.' };
  const modelsAt = text.indexOf('"models"', providerAt);
  const brace = modelsAt < 0 ? -1 : text.indexOf('{', modelsAt);
  const end = brace < 0 ? -1 : findObjectEnd(text, brace);
  if (end < 0) return { ok: false, message: 'Could not find the provider\'s models block.' };

  let existing = {};
  try {
    existing = JSON.parse(stripComments(text.slice(brace, end + 1))) ?? {};
  } catch { existing = {}; }

  const next = {};
  for (const model of models) {
    if (!model?.id) continue;
    const base = existing[model.id] ?? modelEntry(model);
    // The window can change in basalt_config.json; the picker's limit follows it, other fields stay.
    const context = Number(model?.meta?.n_ctx ?? 0) || base?.limit?.context || 131072;
    next[model.id] = { ...base, limit: { ...(base.limit ?? {}), context } };
  }
  const added = Object.keys(next).filter((id) => !(id in existing));
  const removed = Object.keys(existing).filter((id) => !(id in next));

  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const rendered = JSON.stringify(next, null, 2)
    .split('\n')
    .map((line, index) => (index === 0 ? line : `      ${line}`))
    .join(eol);
  if (rendered === text.slice(brace, end + 1)) {
    return { ok: true, changed: false, added: [], removed: [], message: 'OpenChamber already lists every model' };
  }
  const updated = text.slice(0, brace) + rendered + text.slice(end + 1);
  try {
    await copyFile(OPENCODE_CONFIG, `${OPENCODE_CONFIG}.bak-basalt-sync`);
    await writeFile(OPENCODE_CONFIG, updated, 'utf8');
  } catch (error) {
    return { ok: false, message: `Could not write ${OPENCODE_CONFIG}: ${error?.message || error}` };
  }
  const parts = [];
  if (added.length) parts.push(`added ${added.join(', ')}`);
  if (removed.length) parts.push(`removed ${removed.join(', ')}`);
  const count = Object.keys(next).length;
  return {
    ok: true,
    changed: true,
    added,
    removed,
    message: `OpenChamber lists ${count} model${count === 1 ? '' : 's'}${parts.length ? ` (${parts.join('; ')})` : ' (context updated)'}`,
  };
};

const readState = async () => {
  const [health, status, models, opencode, config, store, backups, panelSettings] = await Promise.all([
    get('/health'),
    get('/v1/status'),
    get('/v1/models'),
    readOpenCode(),
    readBasaltConfig(),
    readNoteStore(),
    listBackups(),
    readPanelSettings(),
  ]);
  const engine = typeof status.body?.engine === 'string' ? status.body.engine.trim() : '';
  const version = engine || await readBinaryVersion() || null;
  const modelList = Array.isArray(models.body?.data) ? models.body.data : [];
  const notes = {};
  for (const entry of modelList) {
    if (entry?.id) notes[entry.id] = noteFor(store, entry.id);
  }
  return {
    at: Date.now(),
    online: health.status === 200,
    health: health.body,
    status: status.body,
    models: modelList,
    opencode,
    config: { path: config.path, models: config.models, error: config.error },
    backups,
    autoShutdownMinutes: panelSettings.autoShutdownMinutes,
    notes,
    version,
    error: health.status === 200 ? null : (health.error || `Basalt answered ${health.status}`),
    dir: DIR,
    base: BASE,
  };
};

/** Starts `basalt-loop.cmd` hidden; it keeps the server alive on its own. */
const startService = () => new Promise((resolve) => {
  try {
    const child = spawn('wscript.exe', [SERVICE_VBS], {
      cwd: DIR,
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    child.on('error', (error) => resolve({ ok: false, error: String(error?.message || error) }));
    child.on('spawn', () => { child.unref(); resolve({ ok: true }); });
  } catch (error) {
    resolve({ ok: false, error: String(error?.message || error) });
  }
});

/** Runs stop-basalt.cmd and waits for it (it ends the loop and the server). */
const stopService = () => new Promise((resolve) => {
  const child = spawn('cmd.exe', ['/c', STOP_CMD], { cwd: DIR, stdio: 'ignore', windowsHide: true });
  const timer = setTimeout(() => { child.kill(); resolve({ ok: true, note: 'stop took longer than 30 s' }); }, 30_000);
  child.on('error', (error) => { clearTimeout(timer); resolve({ ok: false, error: String(error?.message || error) }); });
  child.on('exit', (code) => { clearTimeout(timer); resolve({ ok: code === 0 }); });
});

const waitForServer = async (ms) => {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    const health = await get('/health', 1500);
    if (health.status === 200) return true;
    await new Promise((resolve) => setTimeout(resolve, 700));
  }
  return false;
};

const tail = async (file, lines) => {
  try {
    const text = await readFile(file, 'utf8');
    const all = text.split(/\r?\n/).filter((line) => line.length > 0);
    return all.slice(-lines);
  } catch {
    return [];
  }
};

const failureText = (result, what) => {
  const message = result.body?.error?.message ?? result.body?.error ?? result.error ?? `HTTP ${result.status}`;
  return `${what} failed: ${typeof message === 'string' ? message : JSON.stringify(message)}`;
};

/** The Work Status section OpenChamber draws itself (no frame). */
const statusView = async () => {
  const state = await readState();
  if (!state.online) {
    return {
      rows: [
        { kind: 'note', id: 'offline', text: 'Basalt is not running. Start it from the Basalt panel.', tone: 'warning' },
      ],
    };
  }
  const health = state.health ?? {};
  const status = state.status ?? {};
  const gpu = status.machine?.gpu ?? null;
  const models = state.models;
  const loaded = models.find((entry) => entry.status?.value === 'loaded') ?? null;
  const loading = models.find((entry) => entry.status?.value === 'loading') ?? null;
  const stateLabel = loading
    ? `loading ${Math.round(Number(health.percent ?? 0))}%`
    : loaded ? 'loaded' : 'unloaded';
  const rows = [{
    kind: 'line',
    id: 'model',
    label: 'Model',
    value: `${(loading ?? loaded)?.id ?? health.model ?? 'basalt'} \u2014 ${stateLabel}`,
    ...(loading ? { content: { kind: 'bar', value: Number(health.percent ?? 0), tone: 'info' } } : {}),
  }];
  if (models.length > 1) {
    rows.push({
      kind: 'line',
      id: 'models',
      label: 'Models',
      value: `${models.filter((entry) => entry.status?.value === 'loaded').length} / ${models.length} loaded`,
    });
  }
  const current = loading ?? loaded ?? models[0] ?? null;
  const ctx = current?.meta?.n_ctx ?? status.context?.native ?? health.max_context ?? null;
  if (ctx) {
    rows.push({
      kind: 'line',
      id: 'context',
      label: 'Context',
      value: `${Math.round(ctx / 1024)}k tokens`,
      tooltip: `${ctx.toLocaleString('en-US')} tokens is the whole window of ${current?.id ?? 'the model'}.`,
    });
  }
  if (gpu) {
    const used = gpu.used_mib ?? 0;
    const total = Math.max(1, gpu.total_mib ?? 1);
    rows.push({
      kind: 'line',
      id: 'vram',
      label: 'VRAM',
      content: { kind: 'bar', value: Math.min(100, (used / total) * 100), tone: used / total > 0.92 ? 'warning' : 'success' },
      value: `${(used / 1024).toFixed(1)} / ${(total / 1024).toFixed(1)} GiB`,
    });
  }
  const decode = status.last_timings?.predicted_per_second;
  if (typeof decode === 'number' && decode > 0) {
    rows.push({ kind: 'line', id: 'decode', label: 'Decode', value: `${decode.toFixed(0)} tok/s` });
  }
  if (state.version) {
    rows.push({ kind: 'line', id: 'server', label: 'Server', value: `Basalt v${state.version}` });
  }
  return { rows };
};

const actions = {
  load: async (model) => {
    const result = await control('/v1/load', model, 600_000);
    return result.status === 200
      ? { ok: true, message: model ? `${model} loaded` : 'Model loaded' }
      : { ok: false, message: failureText(result, model ? `Loading ${model}` : 'Load') };
  },
  unload: async (model) => {
    const result = await control('/v1/unload', model, 120_000);
    if (result.status === 200) return { ok: true, message: model ? `${model} unloaded` : 'Model unloaded' };
    if (result.status === 409) return { ok: false, message: 'A request is running; unload when it finishes' };
    return { ok: false, message: failureText(result, model ? `Unloading ${model}` : 'Unload') };
  },
  context: async (model, body) => {
    if (!model) return { ok: false, message: 'Pick a model first' };
    const context = Number(body?.context);
    if (!Number.isFinite(context) || context < 8192 || context > 1048576) {
      return { ok: false, message: 'Context must be between 8192 and 1048576 tokens' };
    }
    return setModelContext(model, Math.round(context));
  },
  kv: async (model, body) => {
    if (!model) return { ok: false, message: 'Pick a model first' };
    const kv = String(body?.kv ?? '').trim();
    const allowed = allowedKvFor(model);
    if (!allowed.includes(kv)) {
      return { ok: false, message: `KV ${kv || '(empty)'} is not supported for ${model}; use ${allowed.join(', ')}` };
    }
    return setModelKv(model, kv);
  },
  preset: async (model, body) => {
    if (!model) return { ok: false, message: 'Pick a model first' };
    const name = String(body?.preset ?? '').trim();
    const defs = {
      fast: { context: 131072, kv: 'nvfp4' },
      balanced: { context: 131072, kv: 'int8' },
      long: { context: 524288, kv: 'nvfp4' },
    };
    const def = defs[name];
    if (!def) return { ok: false, message: `Unknown preset: ${name}` };
    let kv = def.kv;
    if (/nemochonk|mistral/i.test(model)) kv = name === 'balanced' ? 'int8' : 'fp8';
    if (!allowedKvFor(model).includes(kv)) kv = name === 'balanced' ? 'int8' : allowedKvFor(model)[0];
    const savedCtx = await setModelSetting(model, 'max-context', String(def.context));
    if (!savedCtx.ok) return savedCtx;
    const savedKv = await setModelSetting(model, 'kv', JSON.stringify(kv));
    if (!savedKv.ok) return savedKv;
    return { ok: true, message: `${model}: ${name} preset saved (${Math.round(def.context / 1024)}k, kv ${kv}) - restart to apply` };
  },
  idleUnload: async (model, body) => {
    if (!model) return { ok: false, message: 'Pick a model first' };
    const seconds = Number(body?.seconds);
    if (![300, 900, 1200, 3600].includes(seconds)) {
      return { ok: false, message: 'Idle unload must be 300, 900, 1200 or 3600 seconds (remove the key to disable it)' };
    }
    const saved = await setModelSetting(model, 'idle-unload', String(seconds));
    if (!saved.ok) return saved;
    return { ok: true, message: `${model}: idle-unload ${seconds}s saved - restart to apply` };
  },
  maxRunning: async (model, body) => {
    if (!model) return { ok: false, message: 'Pick a model first' };
    const slots = Number(body?.slots);
    if (![1, 2, 4, 8].includes(slots)) {
      return { ok: false, message: 'Parallel slots must be 1, 2, 4 or 8' };
    }
    if (slots > 1 && /nemochonk|mistral/i.test(model)) {
      return { ok: false, message: `${model}: parallel slots are not confirmed for Mistral 5 Nano; keep 1` };
    }
    const saved = await setModelSetting(model, 'max-running', String(slots));
    if (!saved.ok) return saved;
    return { ok: true, message: `${model}: max-running ${slots} saved - restart to apply` };
  },
  autoShutdown: async (model, body) => {
    const minutes = Number(body?.minutes);
    if (!AUTO_SHUTDOWN_OPTIONS.includes(minutes)) {
      return { ok: false, message: `Auto-off must be one of: ${AUTO_SHUTDOWN_OPTIONS.join(', ')} minutes` };
    }
    try {
      await writePanelSettings({ autoShutdownMinutes: minutes });
      return {
        ok: true,
        message: minutes === -1
          ? 'Auto-off on: server stops right after the model is unloaded'
          : minutes === 0
            ? 'Auto-off disabled'
            : `Auto-off on: server stops after ${minutes} min without requests`,
      };
    } catch (error) {
      return { ok: false, message: `Could not write ${PANEL_SETTINGS_PATH}: ${error?.message || error}` };
    }
  },
  restoreBackup: async (model, body) => {
    const name = String(body?.backup ?? '').trim();
    if (!/^basalt_config\.json\.bak[\w.-]*$/.test(name) || name.includes('..')) {
      return { ok: false, message: 'Pick a config backup from the list' };
    }
    const source = path.join(DIR, name);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    try {
      await copyFile(CONFIG_PATH, path.join(DIR, `basalt_config.json.bak-before-restore-${stamp}`));
      await copyFile(source, CONFIG_PATH);
      return { ok: true, message: `Restored ${name} - restart the server to apply` };
    } catch (error) {
      return { ok: false, message: `Could not restore ${name}: ${error?.message || error}` };
    }
  },
  note: async (model, body) => {
    if (!model) return { ok: false, message: 'Pick a model first' };
    const store = await readNoteStore();
    const note = cleanNote(body?.note);
    try {
      if (note) {
        store[model] = note;
        await writeNoteStore(store);
        return { ok: true, message: `${model}: description saved` };
      }
      delete store[model];
      await writeNoteStore(store);
      return { ok: true, message: `${model}: description reset to the built-in one` };
    } catch (error) {
      return { ok: false, message: `Could not write ${NOTES_PATH}: ${error?.message || error}` };
    }
  },
  sync: async () => {
    const models = await get('/v1/models', 10_000);
    if (models.status !== 200 || !Array.isArray(models.body?.data)) {
      return { ok: false, message: 'Basalt is not answering; start the server first' };
    }
    return syncOpenCode(models.body.data);
  },
  start: async () => {
    const started = await startService();
    if (!started.ok) return { ok: false, message: `Could not start the service: ${started.error}` };
    const up = await waitForServer(25_000);
    return up
      ? { ok: true, message: 'Basalt server started' }
      : { ok: false, message: 'Started the loop, but the server did not answer in 25 s; check logs\\service.log' };
  },
  stop: async () => {
    const stopped = await stopService();
    return stopped.ok
      ? { ok: true, message: 'Basalt service stopped' }
      : { ok: false, message: `Stop failed: ${stopped.error ?? 'see logs'}` };
  },
  restart: async () => {
    const stopped = await stopService();
    if (!stopped.ok) return { ok: false, message: `Stop failed: ${stopped.error ?? 'see logs'}` };
    const started = await startService();
    if (!started.ok) return { ok: false, message: `Could not start the service: ${started.error}` };
    const up = await waitForServer(30_000);
    return up
      ? { ok: true, message: 'Basalt server restarted' }
      : { ok: false, message: 'Restarted, but the server did not answer in 30 s; check logs\\service.log' };
  },
};

const server = http.createServer(async (req, res) => {
  if (req.headers.authorization !== `Bearer ${token}`) {
    json(res, 401, { error: 'unauthorized' });
    return;
  }
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  try {
    if (req.method === 'GET' && url.pathname === '/health') {
      json(res, 200, { ok: true });
      return;
    }
    if (req.method === 'GET' && url.pathname === '/state') {
      json(res, 200, await readState());
      return;
    }
    if (req.method === 'GET' && url.pathname === '/status') {
      json(res, 200, await statusView());
      return;
    }
    if (req.method === 'GET' && url.pathname === '/logs') {
      const lines = Math.min(500, Math.max(10, Number(url.searchParams.get('lines') ?? 80) || 80));
      json(res, 200, {
        server: await tail(SERVER_LOG, lines),
        service: await tail(SERVICE_LOG, 20),
        actions: await tail(ACTIONS_LOG, 20),
      });
      return;
    }
    if (req.method === 'POST' && url.pathname === '/action') {
      const body = await readBody(req);
      const action = actions[body?.action];
      if (!action) {
        json(res, 400, { error: 'unknown action' });
        return;
      }
      const model = typeof body?.model === 'string' && body.model.trim() ? body.model.trim() : null;
      const result = await action(model, body);
      await logAction(body.action, model, result.ok === true, result.message);
      json(res, 200, result);
      return;
    }
    json(res, 404, { error: 'not found' });
  } catch (error) {
    json(res, 500, { error: String(error?.message || error) });
  }
});

server.listen(port, '127.0.0.1');

// Auto-off: when enabled, the whole server process is stopped after the idle
// timeout. The countdown baseline is the last request; when the last loaded
// model is unloaded, it restarts from that moment (a model that was just
// loaded gets the same grace). With no model ever observed loaded, the
// baseline is the server's own idle time (last request, else its start).
// Poll interval is overridable for tests.
const autoPollMs = Number(process.env.BASALT_AUTOSHUTDOWN_POLL_MS || 30000);
let autoBusy = false;
let autoStopArmed = true;
let autoStoppedAt = 0;
let autoPrevLoadedId = null;
let autoLoadedAt = 0;
let autoUnloadAt = 0;
let autoFirstSeenAt = 0;
const autoTick = async () => {
  if (autoBusy) return;
  autoBusy = true;
  try {
    const { autoShutdownMinutes } = await readPanelSettings();
    if (!autoShutdownMinutes) return;
    const [status, modelsRes] = await Promise.all([
      get('/v1/status', 3000),
      get('/v1/models', 3000),
    ]);
    if (status.status !== 200 || !status.body) return;
    const body = status.body;
    const nowSec = Date.now() / 1000;
    if (!autoFirstSeenAt) autoFirstSeenAt = Math.floor(nowSec);

    const modelList = Array.isArray(modelsRes.body?.data) ? modelsRes.body.data : [];
    const loadedEntry = modelList.find((entry) => entry.status?.value === 'loaded' && !entry.asleep) ?? null;
    const loadedId = loadedEntry?.id ?? (body.loaded ? body.model ?? 'loaded' : null);
    if (loadedId && !autoPrevLoadedId) {
      autoLoadedAt = Math.floor(nowSec);
      autoUnloadAt = 0;
    }
    if (!loadedId && autoPrevLoadedId) {
      autoUnloadAt = Math.floor(nowSec);
      autoLoadedAt = 0;
    }
    autoPrevLoadedId = loadedId;

    const running = (body.activity?.in_flight ?? 0) > 0 || (body.concurrency?.running ?? 0) > 0;
    if (running) return;
    if (autoShutdownMinutes === -1) {
      // On-unload mode: stop right after the last loaded model was unloaded.
      // With no unload observed (server started with no model), do nothing.
      if (loadedId || !autoUnloadAt) return;
      if (!autoStopArmed) {
        if (autoUnloadAt !== autoStoppedAt) autoStopArmed = true;
        else return;
      }
      const stoppedOnUnload = await stopService();
      if (stoppedOnUnload.ok) {
        autoStopArmed = false;
        autoStoppedAt = autoUnloadAt;
      }
      await logAction(
        'autoShutdown',
        null,
        stoppedOnUnload.ok === true,
        stoppedOnUnload.ok ? 'stopped right after model unload' : `stop failed: ${stoppedOnUnload.error ?? 'see logs'}`,
      );
      return;
    }
    const lastActivity = Number(body.activity?.last_request_at ?? body.started ?? 0) || autoFirstSeenAt;
    let baseline;
    let baselineLabel;
    if (!loadedId && autoUnloadAt) {
      baseline = Math.max(autoUnloadAt, lastActivity);
      baselineLabel = autoUnloadAt >= lastActivity ? 'since unload' : 'since last request';
    } else if (loadedId && autoLoadedAt > lastActivity) {
      baseline = autoLoadedAt;
      baselineLabel = 'since load';
    } else {
      baseline = lastActivity;
      baselineLabel = 'since last request';
    }
    if (!autoStopArmed) {
      if (baseline !== autoStoppedAt) autoStopArmed = true;
      else return;
    }
    const idleSeconds = nowSec - baseline;
    if (idleSeconds < autoShutdownMinutes * 60) return;
    const stopped = await stopService();
    if (stopped.ok) {
      autoStopArmed = false;
      autoStoppedAt = baseline;
    }
    await logAction(
      'autoShutdown',
      null,
      stopped.ok === true,
      stopped.ok
        ? `stopped after ${Math.round(idleSeconds / 60)} min idle (limit ${autoShutdownMinutes} min, ${baselineLabel})`
        : `stop failed: ${stopped.error ?? 'see logs'}`,
    );
  } catch {
    // A failed probe must never stop the server by accident.
  } finally {
    autoBusy = false;
  }
};
const autoTimer = setInterval(() => { void autoTick(); }, autoPollMs > 0 ? autoPollMs : 30000);
autoTimer.unref?.();

process.on('SIGTERM', () => process.exit(0));
process.on('SIGINT', () => process.exit(0));

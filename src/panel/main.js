// Basalt panel: reads the extension's local service (which talks to the Basalt
// server) and offers the controls the server exposes - a model per row can be
// loaded or unloaded, plus the background service itself.
import { connectHost, HostRequestError } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

const POLL_MS = 3000;

const STYLE = `
  /* Fallbacks first: applyHostReady overrides these inline when the host sends its palette. */
  :root {
    --oc-bg: #faf9f7; --oc-fg: #262521; --oc-muted: #696960; --oc-border: #e2e0dc;
    --oc-primary: #2f6feb; --oc-primary-text: #1f57c4; --oc-elevated: #ffffff; --oc-elevated-fg: #262521;
    --oc-success: #1a7f37; --oc-warning: #9a6700; --oc-error: #b42318;
    --oc-radius: 8px; --oc-font: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
    --oc-mono: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, monospace;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --oc-bg: #1b1b19; --oc-fg: #ece9e2; --oc-muted: #a8a49b; --oc-border: #33322e;
      --oc-primary: #7aa2ff; --oc-primary-text: #a9c1ff; --oc-elevated: #26251f; --oc-elevated-fg: #f2efe8;
      --oc-success: #57d38c; --oc-warning: #e2b34a; --oc-error: #ff8d80;
    }
  }

  html, body { margin: 0; color: var(--oc-fg); font: 13px/1.55 var(--oc-font);
    background: var(--oc-bg); color-scheme: light dark; }
  html, body { height: 100%; overflow-y: auto; overflow-x: hidden; }
  * { box-sizing: border-box; }
  #root { display: flex; flex-direction: column; gap: 14px; padding: 14px 14px 28px; }

  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .label { font-size: 10.5px; font-weight: 650; letter-spacing: .07em; color: color-mix(in srgb, var(--oc-fg) 68%, transparent); text-transform: uppercase; }

  /* Header: one calm status card, so the server state reads at a glance. */
  .head { display: flex; align-items: flex-start; gap: 10px; padding: 13px 14px;
    border: 1px solid var(--oc-border); border-radius: 14px;
    background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .head .titles { flex: 1; min-width: 0; }
  .title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; letter-spacing: -.015em; }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--oc-muted); flex: none; }
  .dot.on { background: var(--oc-success); box-shadow: 0 0 0 3px color-mix(in srgb, var(--oc-success) 18%, transparent); }
  .dot.busy { background: var(--oc-warning); box-shadow: 0 0 0 3px color-mix(in srgb, var(--oc-warning) 18%, transparent); }
  .meta { color: color-mix(in srgb, var(--oc-fg) 72%, transparent); font-size: 11.5px; line-height: 1.45;
    overflow-wrap: anywhere; margin-top: 2px; }
  .pill { font-size: 11px; font-weight: 650; line-height: 20px; padding: 1px 9px; border-radius: 999px; white-space: nowrap;
    background: color-mix(in srgb, var(--oc-fg) 10%, transparent); color: var(--oc-fg); }
  .pill.on { background: color-mix(in srgb, var(--oc-success) 18%, transparent); color: var(--oc-success); }
  .pill.busy { background: color-mix(in srgb, var(--oc-warning) 18%, transparent); color: var(--oc-warning); }
  .pill.off { background: color-mix(in srgb, var(--oc-error) 16%, transparent); color: var(--oc-error); }

  /* Flash line for action results */
  .note { font-size: 12px; line-height: 1.5; padding: 9px 11px; border-radius: 9px;
    border: 1px solid var(--oc-border); background: color-mix(in srgb, var(--oc-fg) 5%, transparent);
    color: color-mix(in srgb, var(--oc-fg) 86%, transparent); }
  .note.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent); border-color: color-mix(in srgb, var(--oc-error) 28%, transparent); color: var(--oc-error); }

  /* At-a-glance stats: a predictable 2x2 grid in the rail. */
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .stat { display: flex; flex-direction: column; gap: 4px; padding: 11px 12px 12px;
    border: 1px solid var(--oc-border); border-radius: 12px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .stat-top { display: flex; align-items: baseline; gap: 6px; }
  .stat-top .label { flex: 1; }
  .big { font-size: 19px; font-weight: 700; line-height: 1.2; letter-spacing: -.015em; color: var(--oc-fg); }
  .sub { color: color-mix(in srgb, var(--oc-fg) 72%, transparent); font-size: 11px; line-height: 1.4;
    overflow-wrap: anywhere; }
  .bar { height: 6px; border-radius: 999px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 10%, transparent); }
  .bar > span { display: block; height: 100%; border-radius: 999px; background: var(--oc-primary); transition: width .3s ease; }
  .bar.warn > span { background: var(--oc-warning); }

  /* Server controls: one quiet toolbar card. */
  .actions { display: flex; flex-wrap: wrap; gap: 7px; padding: 9px;
    border: 1px solid var(--oc-border); border-radius: 12px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  button { font: inherit; font-size: 12px; height: 30px; padding: 0 12px; border-radius: 8px; cursor: pointer;
    border: 1px solid color-mix(in srgb, var(--oc-fg) 12%, transparent);
    background: color-mix(in srgb, var(--oc-fg) 7%, transparent); color: var(--oc-fg); }
  button:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 13%, transparent); }
  button:disabled { opacity: .45; cursor: default; }
  button.primary { background: color-mix(in srgb, var(--oc-primary) 18%, transparent); border-color: color-mix(in srgb, var(--oc-primary) 30%, transparent);
    color: var(--oc-primary-text, var(--oc-primary)); font-weight: 650; }
  button.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-primary) 27%, transparent); }
  button.danger { color: var(--oc-error); border-color: color-mix(in srgb, var(--oc-error) 22%, transparent); }
  button.danger:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 13%, transparent); }
  button.link { height: auto; padding: 3px 6px; background: none; border-color: transparent; font-size: 11px; color: var(--oc-muted); }
  button.link:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 7%, transparent); color: var(--oc-fg); text-decoration: none; }
  button:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible {
    outline: 2px solid var(--oc-primary); outline-offset: 2px; }

  /* Models: each one is a card you scan top to bottom - name and state, settings, note. */
  .section { display: flex; flex-direction: column; gap: 8px; }
  .section-head { display: flex; align-items: center; gap: 8px; padding: 0 2px; }
  .section-head .label { flex: 1; }
  .count { font-size: 10.5px; font-weight: 600; line-height: 18px; padding: 0 8px; border-radius: 999px;
    background: color-mix(in srgb, var(--oc-fg) 8%, transparent); color: color-mix(in srgb, var(--oc-fg) 72%, transparent); }
  .models-list { display: flex; flex-direction: column; gap: 10px; }
  .mcard { display: flex; flex-direction: column; gap: 9px; padding: 12px 13px 13px;
    border: 1px solid var(--oc-border); border-radius: 14px; background: color-mix(in srgb, var(--oc-fg) 3.5%, transparent); }
  .mcard.loaded { border-color: color-mix(in srgb, var(--oc-primary) 38%, transparent);
    background: color-mix(in srgb, var(--oc-primary) 8%, transparent);
    box-shadow: inset 3px 0 0 var(--oc-primary); }
  .mhead { display: flex; align-items: center; gap: 8px; }
  .collapse-btn { width: 26px; height: 26px; padding: 0; flex: none; display: grid; place-items: center;
    background: transparent; border-color: transparent; border-radius: 7px; color: var(--oc-muted); }
  .collapse-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 8%, transparent); color: var(--oc-fg); }
  .chev { width: 7px; height: 7px; margin-top: -3px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor;
    transform: rotate(45deg); transition: transform .18s ease; }
  .collapse-btn.collapsed .chev { margin-top: 0; margin-left: -3px; transform: rotate(-45deg); }
  .mcard.collapsed { padding-top: 10px; padding-bottom: 10px; }
  .mname { flex: 0 1 auto; max-width: 44%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font-weight: 650; font-size: 13.5px; letter-spacing: -.005em; }
  .mdir { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font-family: var(--oc-mono); font-size: 10.5px; color: color-mix(in srgb, var(--oc-fg) 52%, transparent); }
  .tag { font-size: 10.5px; font-weight: 650; padding: 2px 8px; line-height: 17px; border-radius: 999px;
    background: color-mix(in srgb, var(--oc-fg) 9%, transparent); color: color-mix(in srgb, var(--oc-fg) 74%, transparent); }
  .tag.on { background: color-mix(in srgb, var(--oc-success) 18%, transparent); color: var(--oc-success); }
  .tag.busy { background: color-mix(in srgb, var(--oc-warning) 18%, transparent); color: var(--oc-warning); }
  .tag.error { background: color-mix(in srgb, var(--oc-error) 16%, transparent); color: var(--oc-error); }
  .mcard button { height: 28px; padding: 0 12px; font-size: 11.5px; }
  .mcard button.toggle { width: 44px; height: 24px; padding: 2px; flex: none; cursor: pointer;
    border-radius: 999px; border: 1px solid color-mix(in srgb, var(--oc-fg) 18%, transparent);
    background: color-mix(in srgb, var(--oc-fg) 14%, transparent); }
  .mcard button.toggle:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 20%, transparent); }
  .mcard button.toggle.on { background: var(--oc-primary); border-color: var(--oc-primary); }
  .mcard button.toggle.on:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-primary) 86%, var(--oc-fg)); }
  .mcard button.toggle.busy { background: color-mix(in srgb, var(--oc-warning) 45%, transparent); border-color: var(--oc-warning); cursor: progress; }
  .toggle .thumb { display: block; width: 18px; height: 18px; border-radius: 50%;
    background: var(--oc-bg); border: 1px solid var(--oc-border);
    transform: translateX(0); transition: transform .18s ease, background .18s ease; }
  .toggle.on .thumb { transform: translateX(20px); }
  .toggle.busy .thumb { transform: translateX(10px); background: var(--oc-warning); border-color: var(--oc-warning); }
  .toggle:disabled { opacity: .5; cursor: default; }
  .mctl { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 14px; padding: 9px 10px;
    border-radius: 10px; background: color-mix(in srgb, var(--oc-fg) 5%, transparent); }
  .field { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: color-mix(in srgb, var(--oc-fg) 72%, transparent); }
  .auto-off-field { margin-left: auto; }
  .fname { font-size: 10px; font-weight: 650; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
  select { font: inherit; font-size: 11.5px; height: 28px; padding: 0 4px; border: 1px solid var(--oc-border); border-radius: 7px;
    background: var(--oc-bg); color: var(--oc-fg); cursor: pointer; }
  select:hover:not(:disabled) { border-color: color-mix(in srgb, var(--oc-fg) 24%, transparent); }
  select:disabled { opacity: .45; cursor: default; }
  .running { margin-left: auto; font-size: 10.5px; color: var(--oc-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .mmeta { flex: none; font-size: 10px; color: color-mix(in srgb, var(--oc-fg) 52%, transparent); white-space: nowrap; }
  button.mdir { height: auto; padding: 0; border: 0; border-radius: 4px; background: transparent; text-align: left; }
  button.mdir:hover:not(:disabled) { background: transparent; color: color-mix(in srgb, var(--oc-fg) 78%, transparent); text-decoration: underline; text-underline-offset: 2px; }
  .search-input { font: inherit; font-size: 11.5px; height: 27px; width: 118px; padding: 0 8px; border-radius: 7px;
    border: 1px solid var(--oc-border); background: var(--oc-bg); color: var(--oc-fg); }
  .search-input:focus { outline: none; border-color: var(--oc-primary); }
  button.fav-filter { width: 30px; height: 27px; padding: 0; flex: none; display: grid; place-items: center;
    font-size: 17px; line-height: 1; border-radius: 7px; color: color-mix(in srgb, var(--oc-fg) 45%, transparent); }
  button.fav-filter:hover:not(:disabled) { color: color-mix(in srgb, var(--oc-fg) 78%, transparent); }
  button.fav-filter.fav-on { color: #ca8a04; border-color: color-mix(in srgb, #ca8a04 45%, transparent);
    background: color-mix(in srgb, #ca8a04 12%, transparent); }
  button.fav-filter.fav-on:hover:not(:disabled) { color: #ca8a04; }
  .preset-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .preset-row .plabel { font-size: 10px; font-weight: 650; letter-spacing: .06em; text-transform: uppercase; color: var(--oc-muted); margin-right: 2px; }
  .preset-row button { height: 24px; padding: 0 9px; font-size: 10.5px; }
  .backup-list { display: flex; flex-direction: column; padding: 0 12px 10px; gap: 2px; }
  .backup-row { display: flex; align-items: center; gap: 8px; padding: 4px 0; border-top: 1px solid var(--oc-border); font-size: 11px; }
  .backup-row:first-child { border-top: 0; }
  .backup-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--oc-mono); font-size: 10.5px; }
  .backup-meta { color: var(--oc-muted); font-size: 10.5px; white-space: nowrap; }
  .spark { width: 100%; height: 22px; display: block; }
  .spark polyline { fill: none; stroke: var(--oc-primary); stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
  .bar.vram { background: linear-gradient(90deg, color-mix(in srgb, var(--oc-success) 32%, transparent) 0 65%, color-mix(in srgb, var(--oc-warning) 32%, transparent) 65% 88%, color-mix(in srgb, var(--oc-error) 32%, transparent) 88% 100%); }
  #root.density-compact { gap: 10px; padding-top: 10px; }
  #root.density-compact .stat { padding: 8px 10px 9px; }
  #root.density-compact .mcard { padding: 9px 11px 10px; gap: 7px; }
  #root.density-compact .msum, #root.density-compact .pitem { font-size: 11px; }
  #root.density-compact .head { padding: 10px 12px; }

  /* The note: summary first, then the trade-offs in labelled rows. */
  .mnote { display: flex; flex-direction: column; gap: 7px; }
  .msum { font-size: 12px; line-height: 1.55; color: color-mix(in srgb, var(--oc-fg) 88%, transparent); }
  details.more { margin: 0; }
  details.more > summary { list-style: none; cursor: pointer; font-size: 11px; font-weight: 600;
    color: color-mix(in srgb, var(--oc-fg) 76%, transparent); padding: 6px 8px; border-radius: 7px;
    background: color-mix(in srgb, var(--oc-fg) 6%, transparent); user-select: none; }
  details.more > summary::-webkit-details-marker { display: none; }
  details.more > summary::before { content: "\\25B8  "; display: inline-block; transition: transform .15s ease; }
  details.more[open] > summary::before { transform: rotate(90deg); }
  details.more > summary:hover { color: var(--oc-fg); background: color-mix(in srgb, var(--oc-fg) 9%, transparent); }
  .mlines { display: flex; flex-direction: column; gap: 6px; padding-top: 7px; }
  .pitem { display: block; font-size: 11.5px; line-height: 1.55; padding: 7px 9px 8px;
    border-left: 3px solid transparent; border-radius: 0 8px 8px 0;
    color: color-mix(in srgb, var(--oc-fg) 84%, transparent); }
  .pitem.pros { border-left-color: var(--oc-success); background: color-mix(in srgb, var(--oc-success) 7%, transparent); }
  .pitem.cons { border-left-color: var(--oc-error); background: color-mix(in srgb, var(--oc-error) 7%, transparent); }
  .pitem.best { border-left-color: var(--oc-primary); background: color-mix(in srgb, var(--oc-primary) 8%, transparent); }
  .pk { display: inline-block; min-width: 52px; margin-right: 7px; font-size: 9.5px; font-weight: 700;
    letter-spacing: .07em; text-transform: uppercase; vertical-align: 1px; }
  .pk.pros { color: var(--oc-success); }
  .pk.cons { color: var(--oc-error); }
  .pk.best { color: var(--oc-primary-text, var(--oc-primary)); }
  .mfoot { display: flex; gap: 8px; align-items: center; justify-content: flex-end; }
  .mfoot .spacer { flex: 1; }
  .mcard button.fav-btn { width: 29px; height: 29px; padding: 0; flex: none; display: grid; place-items: center;
    font-size: 23px; line-height: 1; background: transparent; border-color: transparent; border-radius: 8px;
    color: color-mix(in srgb, var(--oc-fg) 45%, transparent); }
  .mcard button.fav-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--oc-fg) 8%, transparent); color: color-mix(in srgb, var(--oc-fg) 78%, transparent); }
  .mcard button.fav-btn.fav-on { color: #ca8a04; }
  .mcard button.fav-btn.fav-on:hover:not(:disabled) { color: #ca8a04; background: color-mix(in srgb, #ca8a04 12%, transparent); }

  .medit { display: flex; flex-direction: column; gap: 9px; padding: 10px;
    border: 1px solid var(--oc-border); border-radius: 10px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .mfield { display: flex; flex-direction: column; gap: 3px; }
  textarea { font: inherit; font-size: 11.5px; line-height: 1.5; padding: 7px 8px; border: 1px solid var(--oc-border);
    border-radius: 7px; background: var(--oc-bg); color: var(--oc-fg); resize: vertical; width: 100%; }
  textarea:focus { outline: none; border-color: var(--oc-primary); }
  .mbtns { display: flex; gap: 7px; justify-content: flex-end; }

  /* Logs */
  details.logs { border: 1px solid var(--oc-border); border-radius: 12px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  details.logs > summary { cursor: pointer; padding: 10px 12px; font-size: 10.5px; font-weight: 650; letter-spacing: .06em;
    color: color-mix(in srgb, var(--oc-fg) 72%, transparent); text-transform: uppercase; list-style: none; border-radius: 12px; }
  details.logs > summary::-webkit-details-marker { display: none; }
  details.logs > summary:hover { color: var(--oc-fg); }
  pre { margin: 0; padding: 0 12px 12px; font: 11px/1.6 var(--oc-mono); color: color-mix(in srgb, var(--oc-fg) 78%, transparent);
    white-space: pre-wrap; word-break: break-word; max-height: 280px; overflow-y: auto; }

  /* Footer hint under the models */
  .hint { color: color-mix(in srgb, var(--oc-fg) 74%, transparent); font-size: 11px; line-height: 1.55;
    padding: 9px 11px; border-radius: 10px; background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  .hint .warn { color: var(--oc-warning); font-weight: 600; }
  .empty { color: var(--oc-muted); padding: 14px 12px; font-size: 12px; line-height: 1.5; text-align: center;
    border: 1px dashed var(--oc-border); border-radius: 12px; }

  @media (max-width: 250px) {
    .grid { grid-template-columns: 1fr; }
    .head { flex-direction: column; }
  }
  @media (prefers-reduced-motion: reduce) {
    .bar > span, details.more > summary::before, .toggle .thumb, .chev { transition: none; }
  }
`;

const host = connectHost();
const root = document.querySelector('#root');
if (!root) throw new Error('Missing #root');
const style = document.createElement('style');
style.textContent = STYLE;
document.head.append(style);

const el = (tag, className = '', text = '') => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const dot = el('span', 'dot');
const name = el('div', 'title', 'Basalt');
name.prepend(dot);
const meta = el('div', 'meta', 'Reading\u2026');
const pill = el('span', 'pill', '\u2026');
const head = el('div', 'head');
const titles = el('div', 'titles');
titles.append(name, meta);
head.append(titles, pill);

const stat = (label) => {
  const value = el('div', 'big num', '\u2014');
  const sub = el('div', 'sub');
  const bar = el('div', 'bar');
  const fill = el('span');
  bar.append(fill);
  bar.hidden = true;
  const top = el('div', 'stat-top');
  top.append(el('span', 'label', label));
  const box = el('div', 'stat');
  box.append(top, value, sub, bar);
  return { box, value, sub, bar, fill };
};

const modelStat = stat('Model');
const vramStat = stat('VRAM');
const speedStat = stat('Decode');
const totalsStat = stat('Requests');
const grid = el('div', 'grid');
grid.append(modelStat.box, vramStat.box, speedStat.box, totalsStat.box);

const spark = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
spark.setAttribute('class', 'spark num');
spark.setAttribute('viewBox', '0 0 100 24');
spark.setAttribute('preserveAspectRatio', 'none');
spark.hidden = true;
const sparkLine = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
spark.append(sparkLine);
speedStat.box.insertBefore(spark, speedStat.bar);

const serviceButton = el('button', '', 'Restart server');
serviceButton.type = 'button';
const stopButton = el('button', 'danger', 'Stop server');
stopButton.type = 'button';
stopButton.addEventListener('click', () => void confirmable('stop', stopButton, 'stop', null, null, 'Confirm stop'));
const openButton = el('button', '', 'Open Basalt UI');
openButton.type = 'button';
openButton.addEventListener('click', () => void openUi());
const autoOffField = el('label', 'field auto-off-field');
const autoOffSelect = el('select');
autoOffSelect.title = 'Stop the whole Basalt server after this long without requests; the countdown runs from the last request, or from unloading the last model (0 = off, On unload = right after unload)';
autoOffSelect.setAttribute('aria-label', 'Auto-off timeout');
for (const [minutes, label] of [[0, 'Off'], [-1, 'On unload'], [15, '15m'], [30, '30m'], [60, '1h'], [120, '2h'], [240, '4h']]) {
  const option = el('option', '', label);
  option.value = String(minutes);
  autoOffSelect.append(option);
}
autoOffSelect.value = '0';
autoOffSelect.addEventListener('change', () => {
  void runAction('autoShutdown', null, autoOffSelect, { minutes: Number(autoOffSelect.value) });
});
autoOffField.append(el('span', 'fname', 'Auto-off'), autoOffSelect);
const actions = el('div', 'actions');
actions.append(serviceButton, stopButton, openButton, autoOffField);

const modelsBox = el('div', 'section');
const modelsHead = el('div', 'section-head');
const modelsLabel = el('span', 'label', 'Models');
const modelsCount = el('span', 'count');
const syncButton = el('button', 'primary', 'Sync to OpenChamber');
syncButton.type = 'button';
syncButton.hidden = true;
syncButton.addEventListener('click', () => void runAction('sync', null, syncButton));
modelsHead.append(modelsLabel, modelsCount, syncButton);
const searchInput = el('input', 'search-input');
searchInput.type = 'search';
searchInput.placeholder = 'Search models';
searchInput.setAttribute('aria-label', 'Search models');
searchInput.addEventListener('input', () => {
  modelQuery = searchInput.value;
  modelsSignature = 'init';
  if (lastState) render(lastState);
});
const favFilterButton = el('button', 'fav-filter', '\u2606');
favFilterButton.type = 'button';
favFilterButton.title = 'Show favorites only';
favFilterButton.setAttribute('aria-label', 'Show favorites only');
favFilterButton.setAttribute('aria-pressed', 'false');
favFilterButton.addEventListener('click', () => {
  favoritesOnly = !favoritesOnly;
  saveUI();
  modelsSignature = 'init';
  if (lastState) render(lastState);
});
const expandAllButton = el('button', 'link', 'Expand all');
expandAllButton.type = 'button';
expandAllButton.addEventListener('click', () => {
  collapsedIds.clear();
  saveUI();
  modelsSignature = 'init';
  if (lastState) render(lastState);
});
const collapseAllButton = el('button', 'link', 'Collapse all');
collapseAllButton.type = 'button';
collapseAllButton.addEventListener('click', () => {
  for (const entry of lastState?.models ?? []) if (entry.id) collapsedIds.add(entry.id);
  saveUI();
  modelsSignature = 'init';
  if (lastState) render(lastState);
});
const densityButton = el('button', 'link', 'Compact');
densityButton.type = 'button';
densityButton.addEventListener('click', () => {
  density = density === 'compact' ? 'comfortable' : 'compact';
  applyDensity();
  saveUI();
});
const copyNotesButton = el('button', 'link', 'Copy notes');
copyNotesButton.type = 'button';
copyNotesButton.addEventListener('click', async () => {
  try {
    await host.writeClipboard(JSON.stringify(lastState?.notes ?? {}, null, 2));
    showNote('Model notes copied to the clipboard');
  } catch {
    showNote('Could not copy the notes', true);
  }
});
modelsHead.append(searchInput, favFilterButton, expandAllButton, collapseAllButton, densityButton, copyNotesButton);
const modelsList = el('div', 'models-list');
const modelsHint = el('div', 'hint');
modelsBox.append(modelsHead, modelsList, modelsHint);

const backupBox = el('details', 'logs');
const backupSummary = el('summary', '', 'Config backups');
const backupList = el('div', 'backup-list');
backupBox.append(backupSummary, backupList);

const details = el('details', 'logs');
const summary = el('summary', '', 'Logs');
const pre = el('pre', '', 'Loading\u2026');
details.append(summary, pre);

const note = el('div', 'note');
note.hidden = true;

root.append(head, note, grid, actions, modelsBox, backupBox, details);

let busy = false;
let lastState = null;
let modelsSignature = 'init';
const dirtyKv = new Set();
const initialKv = new Map();
const openNotes = new Set();
const collapsedIds = new Set();
const favoriteIds = new Set();
const decodeHistory = [];
let modelQuery = '';
let favoritesOnly = false;
let density = 'comfortable';
let storageOpts;
let uiLoaded = false;
let lastDecodeCount = null;
let armedKey = null;
let armedUntil = 0;
let lastLoadedId = null;
let lastLoadingId = null;
let lastStarted = null;

const showNote = (text, isError) => {
  note.textContent = text;
  note.hidden = !text;
  note.className = isError ? 'note error' : 'note';
};

const gib = (mib) => (mib / 1024).toFixed(1);
const uptime = (seconds) => {
  if (!Number.isFinite(seconds)) return '\u2014';
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m ${s % 60}s`;
};

const failureText = (error) => {
  if (error instanceof HostRequestError) {
    if (error.code === 'NO_SERVICE' || error.code === 'NOT_GRANTED') {
      return 'Allow the local service for Basalt in Settings \u2192 Extensions.';
    }
    if (error.code === 'DISABLED') return 'Basalt is paused in Settings \u2192 Extensions.';
    if (error.code === 'SERVICE_FAILED') return 'The Basalt service stopped. It restarts on the next refresh.';
  }
  return 'Could not reach the Basalt service.';
};

const stateTag = (value) => {
  if (value === 'loaded') return 'on';
  if (value === 'loading' || value === 'starting' || value === 'downloading') return 'busy';
  if (value === 'failed' || value === 'missing') return 'error';
  return '';
};

const CONTEXTS = [
  { value: 131072, label: '128k' },
  { value: 262144, label: '256k' },
  { value: 524288, label: '512k' },
];

const KVS = ['fp16', 'int8', 'nvfp4'];

const kvOptionsFor = (entry) => {
  const id = String(entry?.id ?? '').toLowerCase();
  if (/nemochonk|mistral/.test(id)) return ['fp8', 'int8'];
  if (/glimmer/.test(id)) return ['fp16', 'int8', 'fp8', 'nvfp4'];
  return ['fp16', 'int8', 'nvfp4', 'q4_0', 'k8v4', 'k8v5'];
};

let editingId = null;
let draftNote = null;

const editingControl = () => {
  const active = document.activeElement;
  if (!active || !modelsList.contains(active)) return false;
  return active.tagName === 'SELECT' || active.tagName === 'INPUT' || active.tagName === 'TEXTAREA';
};

const focusModel = (id) => {
  if (!id) return;
  for (const entry of lastState?.models ?? []) {
    if (entry.id && entry.id !== id) collapsedIds.add(entry.id);
  }
  collapsedIds.delete(id);
  modelsSignature = 'init';
  saveUI();
};

const UI_KEY = 'basalt-panel-ui-v1';

const saveUI = () => {
  try {
    if (!host.storage) return;
    void host.storage.set(UI_KEY, {
      v: 1,
      collapsed: [...collapsedIds],
      openNotes: [...openNotes],
      favorites: [...favoriteIds],
      favoritesOnly,
      density,
    }, storageOpts).catch(() => {});
  } catch { /* storage is best-effort UI state */ }
};

const loadUI = async () => {
  try {
    if (!host.storage) return;
    const saved = await host.storage.get(UI_KEY, storageOpts);
    if (!saved || typeof saved !== 'object') return;
    const addStrings = (target, value) => {
      if (!Array.isArray(value)) return;
      for (const item of value) if (typeof item === 'string') target.add(item);
    };
    addStrings(collapsedIds, saved.collapsed);
    addStrings(openNotes, saved.openNotes);
    addStrings(favoriteIds, saved.favorites);
    if (typeof saved.favoritesOnly === 'boolean') favoritesOnly = saved.favoritesOnly;
    if (saved.density === 'compact' || saved.density === 'comfortable') density = saved.density;
  } catch { /* keep defaults */ }
};

const applyDensity = () => {
  root.classList.toggle('density-compact', density === 'compact');
  densityButton.textContent = density === 'compact' ? 'Comfortable' : 'Compact';
};

const saveNote = async (model, reset) => {
  const note = reset ? null : (draftNote ? { ...draftNote } : null);
  busy = true;
  showNote(reset ? 'Resetting the description...' : 'Saving the description...');
  try {
    const body = JSON.stringify({ action: 'note', model, note });
    const result = await host.serviceRequest({ method: 'POST', path: '/action', body });
    const parsed = result.status === 200 ? JSON.parse(result.body) : { ok: false, message: 'The service refused the action.' };
    if (parsed.ok) {
      editingId = null;
      draftNote = null;
    }
    showNote(parsed.message ?? '', parsed.ok !== true);
    void host.toast({ kind: parsed.ok ? 'success' : 'error', message: parsed.message ?? (parsed.ok ? 'Saved' : 'Failed') });
  } catch (error) {
    showNote(failureText(error), true);
  } finally {
    busy = false;
    modelsSignature = 'init';
    await poll();
  }
};

const noteBlock = (entry, note) => {
  const id = entry.id ?? 'model';
  const box = el('div', 'mnote');
  if (editingId === id) {
    if (!draftNote) draftNote = { summary: '', pros: '', cons: '', best: '' };
    const form = el('div', 'medit');
    const fields = [
      ['summary', 'Summary', 'What the model is, one or two lines'],
      ['pros', 'Pros', 'What it is good at / what you gain'],
      ['cons', 'Cons', 'Caveats, memory cost, limits'],
      ['best', 'Best for', 'Tasks to use this model for'],
    ];
    for (const [key, label, hint] of fields) {
      const field = el('label', 'mfield');
      field.append(el('span', 'label', label));
      const input = el('textarea');
      input.rows = key === 'best' ? 1 : 2;
      input.placeholder = hint;
      input.value = draftNote[key] ?? '';
      input.addEventListener('input', () => { if (draftNote) draftNote[key] = input.value; });
      field.append(input);
      form.append(field);
    }
    const buttons = el('div', 'mbtns');
    const save = el('button', 'primary', 'Save');
    save.disabled = busy;
    save.addEventListener('click', () => void saveNote(id, false));
    const cancel = el('button', '', 'Cancel');
    cancel.disabled = busy;
    cancel.addEventListener('click', () => {
      editingId = null;
      draftNote = null;
      modelsSignature = 'init';
      if (lastState) render(lastState);
    });
    buttons.append(save, cancel);
    form.append(buttons);
    box.append(form);
    return box;
  }

  if (note) {
    if (note.summary) box.append(el('div', 'msum', note.summary));
    const more = el('details', 'more');
    more.open = openNotes.has(id);
    more.addEventListener('toggle', () => {
      if (more.open) openNotes.add(id);
      else openNotes.delete(id);
      saveUI();
    });
    more.append(el('summary', '', 'Pros, cons & best use'));
    const lines = el('div', 'mlines');
    const addItem = (kind, label, text) => {
      const item = el('div', 'pitem ' + kind);
      item.append(el('span', 'pk ' + kind, label), document.createTextNode(text));
      lines.append(item);
    };
    if (note.pros) addItem('pros', 'Pros', note.pros);
    if (note.cons) addItem('cons', 'Cons', note.cons);
    if (note.best) addItem('best', 'Best for', note.best);
    if (lines.childElementCount > 0) more.append(lines);
    box.append(more);
  }
  const foot = el('div', 'mfoot');
  const edit = el('button', 'link', note ? 'Edit' : 'Add description');
  edit.disabled = busy;
  edit.addEventListener('click', () => {
    editingId = id;
    collapsedIds.delete(id);
    draftNote = note
      ? { summary: note.summary || '', pros: note.pros || '', cons: note.cons || '', best: note.best || '' }
      : { summary: '', pros: '', cons: '', best: '' };
    modelsSignature = 'init';
    if (lastState) render(lastState);
  });
  foot.append(edit);
  if (note && note.custom) {
    const reset = el('button', 'link', 'Reset');
    reset.title = 'Drop your description and go back to the built-in one';
    reset.disabled = busy;
    reset.addEventListener('click', () => void saveNote(id, true));
    foot.append(reset);
  }
  box.append(foot);
  return box;
};

const modelRow = (entry, online, cfg, note, percent) => {
  const value = entry.status?.value ?? 'unknown';
  const modelId = entry.id ?? 'model';
  const saved = cfg?.maxContext ?? null;
  const savedKv = cfg?.kv ?? null;
  const modelPath = cfg?.model ?? null;
  const sizeBytes = cfg?.sizeBytes ?? null;
  const idleUnload = cfg?.idleUnload ?? null;
  const maxRunning = cfg?.maxRunning ?? 1;
  const fileMissing = cfg?.exists === false && !cfg?.pendingDownload;
  const collapsed = collapsedIds.has(modelId) && editingId !== modelId;
  const card = el('div', (value === 'loaded' && !entry.asleep ? 'mcard loaded' : 'mcard') + (collapsed ? ' collapsed' : ''));

  const rowName = el('span', 'mname', entry.id ?? 'model');
  rowName.title = entry.id ?? '';
  const normalizedPath = modelPath ? String(modelPath).replace(/\//g, '\\') : '';
  const cutAt = normalizedPath.lastIndexOf('\\');
  const dirText = cutAt > 0 ? normalizedPath.slice(0, cutAt) : '';
  const dir = dirText ? el('button', 'mdir num', dirText) : null;
  if (dir) {
    dir.type = 'button';
    dir.title = `Copy full path: ${normalizedPath}`;
    dir.setAttribute('aria-label', `Copy model path ${normalizedPath}`);
    dir.addEventListener('click', async () => {
      try {
        await host.writeClipboard(normalizedPath);
        void host.toast({ kind: 'success', message: 'Model path copied' });
      } catch {
        showNote('Could not copy the path', true);
      }
    });
  }
  const sizeLabel = sizeBytes ? `${(sizeBytes / 1073741824).toFixed(1)} GiB` : '';
  const ctxForMeta = saved ?? entry.meta?.n_ctx ?? null;
  const metaText = [sizeLabel, ctxForMeta ? `${Math.round(ctxForMeta / 1024)}k` : '', savedKv ?? ''].filter(Boolean).join(' \u00B7 ');
  const metaSpan = metaText ? el('span', 'mmeta num', metaText) : null;
  let tagText = value === 'loaded' && entry.asleep ? 'asleep' : value;
  if (cfg?.pendingDownload) tagText = 'downloading';
  else if (fileMissing) tagText = 'missing';
  else if (value === 'loading' || value === 'starting') tagText = `${Math.round(Number(percent ?? 0))}%`;
  const tag = el('span', `tag ${stateTag(tagText === 'downloading' ? 'downloading' : fileMissing ? 'missing' : value)}`.trim(), tagText);

  const isLoaded = value === 'loaded';
  const isLoading = value === 'loading' || value === 'starting';
  const action = el('button', 'toggle' + (isLoaded ? ' on' : '') + (isLoading ? ' busy on' : ''));
  action.type = 'button';
  action.setAttribute('role', 'switch');
  action.setAttribute('aria-checked', String(isLoaded || isLoading));
  action.setAttribute('aria-label', `${entry.id ?? 'model'} ${isLoading ? 'loading' : isLoaded ? 'loaded' : 'unloaded'}`);
  action.title = isLoading ? 'Loading...' : isLoaded ? 'Unload model' : 'Load model';
  action.append(el('span', 'thumb'));
  if (isLoaded) {
    action.addEventListener('click', () => {
      const running = (lastState?.status?.activity?.in_flight ?? 0) > 0
        || (lastState?.status?.concurrency?.running ?? 0) > 0;
      const key = 'unload:' + entry.id;
      if (running && !(armedKey === key && Date.now() < armedUntil)) {
        armedKey = key;
        armedUntil = Date.now() + 4000;
        showNote(`Request running - click the switch again to unload ${entry.id}`);
        void host.toast({ kind: 'info', message: 'Request running - click again to unload' });
        return;
      }
      void runAction('unload', entry.id, action);
    });
  } else if (!isLoading) {
    action.addEventListener('click', () => {
      focusModel(entry.id);
      void runAction('load', entry.id, action);
    });
  }
  if (!online || busy || isLoading) action.disabled = true;

  const collapseBtn = el('button', 'collapse-btn' + (collapsed ? ' collapsed' : ''));
  collapseBtn.type = 'button';
  collapseBtn.setAttribute('aria-expanded', String(!collapsed));
  collapseBtn.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Collapse'} ${modelId} card`);
  collapseBtn.title = collapsed ? 'Expand card' : 'Collapse card';
  collapseBtn.append(el('span', 'chev'));
  collapseBtn.addEventListener('click', () => {
    if (collapsedIds.has(modelId)) collapsedIds.delete(modelId);
    else collapsedIds.add(modelId);
    saveUI();
    modelsSignature = 'init';
    if (lastState) render(lastState);
  });

  const isFav = favoriteIds.has(modelId);
  const fav = el('button', 'fav-btn' + (isFav ? ' fav-on' : ''), isFav ? '\u2605' : '\u2606');
  fav.type = 'button';
  fav.title = isFav ? 'Remove from favorites' : 'Add to favorites';
  fav.setAttribute('aria-label', fav.title);
  fav.setAttribute('aria-pressed', String(isFav));
  fav.disabled = busy;
  fav.addEventListener('click', () => {
    if (favoriteIds.has(modelId)) favoriteIds.delete(modelId);
    else favoriteIds.add(modelId);
    saveUI();
    modelsSignature = 'init';
    if (lastState) render(lastState);
  });

  const line1 = el('div', 'mhead');
  line1.append(collapseBtn, fav, rowName, ...(dir ? [dir] : []), ...(metaSpan ? [metaSpan] : []), tag, action);

  const ctxField = el('label', 'field');
  const ctxSelect = el('select');
  ctxSelect.title = 'max-context for this model, saved in basalt_config.json';
  for (const option of CONTEXTS) {
    const node = el('option', '', option.label);
    node.value = String(option.value);
    ctxSelect.append(node);
  }
  const currentCtx = saved ?? entry.meta?.n_ctx ?? CONTEXTS[0].value;
  if (!CONTEXTS.some((option) => option.value === currentCtx)) {
    const node = el('option', '', `${Math.round(currentCtx / 1024)}k`);
    node.value = String(currentCtx);
    ctxSelect.prepend(node);
  }
  ctxSelect.value = String(currentCtx);
  if (!online || busy) ctxSelect.disabled = true;
  ctxSelect.addEventListener('change', () => {
    void runAction('context', entry.id, ctxSelect, { context: Number(ctxSelect.value) });
  });
  ctxField.append(el('span', 'fname', 'Context'), ctxSelect);

  const kvField = el('label', 'field');
  const kvSelect = el('select');
  kvSelect.title = 'KV cache format for this model, saved in basalt_config.json';
  const kvOptions = kvOptionsFor(entry);
  for (const kv of kvOptions) {
    const node = el('option', '', kv);
    node.value = kv;
    kvSelect.append(node);
  }
  const currentKv = savedKv ?? kvOptions[0] ?? 'fp16';
  if (!kvOptions.includes(currentKv)) {
    const node = el('option', '', currentKv);
    node.value = currentKv;
    kvSelect.prepend(node);
  }
  kvSelect.value = currentKv;
  if (!online || busy) kvSelect.disabled = true;
  kvSelect.addEventListener('change', () => {
    void runAction('kv', entry.id, kvSelect, { kv: kvSelect.value });
  });
  kvField.append(el('span', 'fname', 'KV cache'), kvSelect);

  const idleField = el('label', 'field');
  const idleSelect = el('select');
  idleSelect.title = 'idle-unload for this model, in seconds (saved in basalt_config.json)';
  const idleOptions = [300, 900, 1200, 3600];
  for (const seconds of idleOptions) {
    const label = seconds === 3600 ? '1h' : `${Math.round(seconds / 60)}m`;
    const node = el('option', '', label);
    node.value = String(seconds);
    idleSelect.append(node);
  }
  const currentIdle = idleUnload ?? 1200;
  if (!idleOptions.includes(currentIdle)) {
    const node = el('option', '', `${currentIdle}s`);
    node.value = String(currentIdle);
    idleSelect.prepend(node);
  }
  idleSelect.value = String(currentIdle);
  if (!online || busy) idleSelect.disabled = true;
  idleSelect.addEventListener('change', () => {
    void runAction('idleUnload', entry.id, idleSelect, { seconds: Number(idleSelect.value) });
  });
  idleField.append(el('span', 'fname', 'Idle unload'), idleSelect);

  const slotsField = el('label', 'field');
  const slotsSelect = el('select');
  slotsSelect.title = 'max-running for this model (parallel requests)';
  const slotOptions = /nemochonk|mistral/i.test(modelId) ? [1] : [1, 2, 4, 8];
  for (const slots of slotOptions) {
    const node = el('option', '', `${slots} slot${slots === 1 ? '' : 's'}`);
    node.value = String(slots);
    slotsSelect.append(node);
  }
  if (!slotOptions.includes(maxRunning)) {
    const node = el('option', '', `${maxRunning} slots`);
    node.value = String(maxRunning);
    slotsSelect.prepend(node);
  }
  slotsSelect.value = String(maxRunning);
  if (!online || busy) slotsSelect.disabled = true;
  slotsSelect.addEventListener('change', () => {
    void runAction('maxRunning', entry.id, slotsSelect, { slots: Number(slotsSelect.value) });
  });
  slotsField.append(el('span', 'fname', 'Slots'), slotsSelect);

  const line2 = el('div', 'mctl');
  line2.append(ctxField, kvField, idleField, slotsField);
  const running = entry.meta?.n_ctx ? `${Math.round(entry.meta.n_ctx / 1024)}k running` : '';
  if (running) line2.append(el('span', 'running num', running));

  const presetRow = el('div', 'preset-row');
  presetRow.append(el('span', 'plabel', 'Preset'));
  for (const [presetName, presetLabel] of [['fast', 'Fast'], ['balanced', 'Balanced'], ['long', 'Long context']]) {
    const presetButton = el('button', '', presetLabel);
    presetButton.disabled = busy || !online;
    presetButton.addEventListener('click', () => void runAction('preset', entry.id, presetButton, { preset: presetName }));
    presetRow.append(presetButton);
  }

  card.append(line1);
  if (!collapsed) {
    card.append(line2, presetRow);
    if (value === 'loading') {
      const bar = el('div', 'bar');
      const fill = el('span');
      fill.style.width = `${Math.min(100, Math.max(0, percent))}%`;
      bar.append(fill);
      card.append(bar);
    }
    card.append(noteBlock(entry, note));
  }
  return card;
};

const drawSpark = () => {
  if (decodeHistory.length < 2) {
    spark.hidden = true;
    return;
  }
  const min = Math.min(...decodeHistory);
  const max = Math.max(...decodeHistory);
  const range = max - min || 1;
  const points = decodeHistory
    .map((value, index) => `${((index / (decodeHistory.length - 1)) * 100).toFixed(1)},${(21 - ((value - min) / range) * 19).toFixed(1)}`)
    .join(' ');
  sparkLine.setAttribute('points', points);
  spark.hidden = false;
};

const render = (state) => {
  lastState = state;
  const health = state.health ?? {};
  const status = state.status ?? {};
  const models = state.models ?? [];
  const online = state.online === true;
  const loaded = models.find((entry) => entry.status?.value === 'loaded' && !entry.asleep) ?? null;
  const loading = models.find((entry) => entry.status?.value === 'loading' || entry.status?.value === 'starting') ?? null;
  const percent = Number(health.percent ?? 0);

  dot.className = online ? (loading ? 'dot busy' : 'dot on') : 'dot';
  pill.className = online ? (loading ? 'pill busy' : loaded ? 'pill on' : 'pill') : 'pill off';
  pill.textContent = online
    ? loading ? `${Math.round(percent)}%` : loaded ? 'Loaded' : 'Idle'
    : 'Offline';

  const current = loading ?? loaded ?? models[0] ?? null;
  const ctx = current?.meta?.n_ctx ?? status.context?.native ?? health.max_context ?? null;
  const version = state.version ? `v${state.version}` : '';
  meta.textContent = online
    ? `${current?.id ?? health.model ?? 'basalt'}${ctx ? ` \u00B7 ${Math.round(ctx / 1024)}k ctx` : ''}${version ? ` \u00B7 ${version}` : ''}`
    : `${state.base ?? ''} \u00B7 not running`;
  meta.title = meta.textContent;

  const ctxLabel = ctx ? `${Math.round(ctx / 1024)}k ctx` : '';
  modelStat.value.textContent = loading ? `${Math.round(percent)}%` : loaded ? 'Loaded' : 'Unloaded';
  modelStat.sub.textContent = loading
    ? [`Reading ${loading.id ?? ''}`.trim(), ctxLabel].filter(Boolean).join(' \u00B7 ')
    : loaded
      ? [loaded.id, ctxLabel, health.images ? 'vision' : ''].filter(Boolean).join(' \u00B7 ')
      : ['Loads on demand', ctxLabel].filter(Boolean).join(' \u00B7 ');
  modelStat.sub.title = modelStat.sub.textContent;
  modelStat.bar.hidden = !loading;
  modelStat.fill.style.width = `${Math.min(100, Math.max(0, percent))}%`;

  const gpu = status.machine?.gpu ?? null;
  if (gpu) {
    const share = Math.min(100, (gpu.used_mib / Math.max(1, gpu.total_mib)) * 100);
    vramStat.value.textContent = `${gib(gpu.used_mib)} / ${gib(gpu.total_mib)}`;
    vramStat.sub.textContent = `${share.toFixed(0)}% used${gpu.temp_c ? ` \u00B7 ${gpu.temp_c}\u00B0C` : ''}`;
    vramStat.bar.hidden = false;
    vramStat.bar.className = share > 92 ? 'bar vram warn' : 'bar vram';
    vramStat.fill.style.width = `${share}%`;
  } else {
    vramStat.value.textContent = '\u2014';
    vramStat.sub.textContent = 'No GPU reading';
    vramStat.bar.hidden = true;
  }

  const decode = status.last_timings?.predicted_per_second;
  speedStat.value.textContent = typeof decode === 'number' && decode > 0 ? `${decode.toFixed(0)}` : '\u2014';
  speedStat.sub.textContent = typeof decode === 'number' && decode > 0 ? 'tok/s \u00B7 last request' : 'No request yet';
  if (typeof decode === 'number' && decode > 0) {
    const requestCount = status.activity?.requests ?? null;
    if (requestCount !== lastDecodeCount) {
      lastDecodeCount = requestCount;
      decodeHistory.push(decode);
      if (decodeHistory.length > 24) decodeHistory.shift();
      drawSpark();
    }
  }

  totalsStat.value.textContent = String(status.activity?.requests ?? 0);
  totalsStat.sub.textContent = online ? `uptime ${uptime(status.uptime_s)}` : 'server offline';

  const cfgModels = state.config?.models ?? [];
  const cfgFor = (id) => cfgModels.find((entry) => entry.alias === id)
    ?? cfgModels.find((entry) => typeof entry.model === 'string'
      && entry.model.split(/[\\/]/).pop()?.replace(/\.basalt$/i, '') === id);
  const savedFor = (id) => cfgFor(id)?.maxContext ?? null;
  const savedKvFor = (id) => cfgFor(id)?.kv ?? null;
  const savedPathFor = (id) => cfgFor(id)?.model ?? null;

  const started = status.started ?? null;
  if (started !== null && lastStarted !== null && started !== lastStarted) {
    dirtyKv.clear();
    initialKv.clear();
  }
  if (started !== null) lastStarted = started;
  for (const entry of models) {
    if (!initialKv.has(entry.id)) initialKv.set(entry.id, savedKvFor(entry.id) ?? 'fp16');
    else if (dirtyKv.has(entry.id) && savedKvFor(entry.id) === initialKv.get(entry.id)) dirtyKv.delete(entry.id);
  }

  // A model that starts loading (or finishes loading) takes the stage: it opens, the rest fold away.
  // Manual folding is left alone after that - this only fires on the transition.
  const loadedEntry = loaded ?? models.find((entry) => entry.status?.value === 'loaded') ?? null;
  const loadedId = loadedEntry?.id ?? null;
  const loadingId = loading?.id ?? null;
  if (loadingId && loadingId !== lastLoadingId) focusModel(loadingId);
  if (loadedId && loadedId !== lastLoadedId) focusModel(loadedId);
  lastLoadingId = loadingId;
  lastLoadedId = loadedId;

  const notes = state.notes ?? {};
  const query = modelQuery.trim().toLowerCase();
  const rankOf = (entry) => {
    const statusValue = entry.status?.value;
    if (statusValue === 'loading' || statusValue === 'starting') return 0;
    if (statusValue === 'loaded') return 1;
    if (favoriteIds.has(entry.id)) return 2;
    return 3;
  };
  const visibleModels = models
    .filter((entry) => !favoritesOnly || favoriteIds.has(entry.id))
    .filter((entry) => !query || [entry.id ?? '', cfgFor(entry.id)?.model ?? '', notes[entry.id]?.summary ?? '']
      .join(' ').toLowerCase().includes(query))
    .slice()
    .sort((a, b) => rankOf(a) - rankOf(b) || String(a.id ?? '').localeCompare(String(b.id ?? '')));
  modelsCount.textContent = models.length ? ((query || favoritesOnly) ? `${visibleModels.length}/${models.length}` : `${models.length}`) : '';
  const signature = online
    ? `${busy ? 'b' : ''}|${editingId ?? ''}|${query}|${[...favoriteIds].sort().join(',')}|${[...collapsedIds].sort().join(',')}|${visibleModels.map((entry) => `${entry.id}:${entry.status?.value}:${entry.meta?.n_ctx}:${savedFor(entry.id)}:${savedKvFor(entry.id)}:${savedPathFor(entry.id)}:${cfgFor(entry.id)?.sizeBytes ?? ''}:${cfgFor(entry.id)?.idleUnload ?? ''}:${cfgFor(entry.id)?.maxRunning ?? ''}:${JSON.stringify(notes[entry.id] ?? null)}`).join('|')}`
    : 'offline';
  if (signature !== modelsSignature && !editingControl()) {
    modelsSignature = signature;
    modelsList.replaceChildren();
    if (visibleModels.length === 0) {
      modelsList.append(el('div', 'empty', online ? (favoritesOnly ? 'No favorite models yet - mark one with the star next to its name.' : query ? 'No models match the search.' : 'No models in the config.') : 'Start the server to list models.'));
    } else {
      for (const entry of visibleModels) {
        modelsList.append(modelRow(entry, online, cfgFor(entry.id), notes[entry.id] ?? null, percent));
      }
    }
  }

  modelsHint.replaceChildren();
  modelsHint.append(el('div', '', 'KV in VRAM: 128k ~ 1.5 GiB - 256k ~ 3 GiB (experts move deeper into RAM) - 512k ~ 6 GiB (tight on 16 GB)'));
  const pending = models
    .map((entry) => ({ id: entry.id, saved: savedFor(entry.id), running: entry.meta?.n_ctx ?? null }))
    .filter((item) => item.saved && item.running && item.saved !== item.running);
  const kvPending = models.map((entry) => entry.id).filter((id) => dirtyKv.has(id));
  if (pending.length > 0 || kvPending.length > 0) {
    const parts = [];
    for (const item of pending) parts.push(`${Math.round(item.saved / 1024)}k for ${item.id}`);
    for (const id of kvPending) parts.push(`kv ${savedKvFor(id) ?? ''} for ${id}`.trim());
    modelsHint.append(el('div', 'warn', `Saved ${parts.join(', ')} - press Restart server`));
  }

  backupList.replaceChildren();
  const backups = state.backups ?? [];
  if (backups.length === 0) {
    backupList.append(el('div', 'empty', 'No backups yet - they appear after the first context or KV change.'));
  } else {
    for (const backup of backups) {
      const row = el('div', 'backup-row');
      const backupName = el('span', 'backup-name', backup.name);
      backupName.title = backup.name;
      const when = new Date(backup.mtime);
      const backupMeta = el('span', 'backup-meta num', `${when.toLocaleDateString()} ${when.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} \u00B7 ${(backup.size / 1024).toFixed(0)} KiB`);
      const restoreButton = el('button', 'link', 'Restore');
      restoreButton.title = 'Restore this config (the current one is saved first)';
      restoreButton.addEventListener('click', () => void confirmable('restore:' + backup.name, restoreButton, 'restoreBackup', null, { backup: backup.name }, 'Confirm restore'));
      row.append(backupName, backupMeta, restoreButton);
      backupList.append(row);
    }
  }

  const listed = state.opencode?.ids ?? [];
  const served = models.map((entry) => entry.id).filter(Boolean);
  const missing = served.filter((id) => !listed.includes(id));
  const extra = listed.filter((id) => !served.includes(id));
  syncButton.hidden = missing.length === 0 && extra.length === 0;
  syncButton.textContent = missing.length > 0 ? `Add ${missing.length} to OpenChamber` : 'Sync OpenChamber';
  syncButton.disabled = busy || !online;
  syncButton.title = state.opencode?.error
    ? state.opencode.error
    : `Rewrites providers.basalt.models in ${state.opencode?.path ?? 'the OpenCode config'}`;

  favFilterButton.textContent = favoritesOnly ? '\u2605' : '\u2606';
  favFilterButton.classList.toggle('fav-on', favoritesOnly);
  favFilterButton.setAttribute('aria-pressed', String(favoritesOnly));
  favFilterButton.title = favoritesOnly ? 'Showing favorites only - click to show all' : 'Show favorites only';

  serviceButton.textContent = online ? 'Restart server' : 'Start server';
  serviceButton.onclick = () => {
    if (online) void confirmable('restart', serviceButton, 'restart', null, null, 'Confirm restart');
    else void runAction('start', null, serviceButton);
  };
  serviceButton.disabled = busy;
  stopButton.disabled = busy || !online;
  const autoMinutes = String(state.autoShutdownMinutes ?? 0);
  if (autoOffSelect.value !== autoMinutes) {
    if (![...autoOffSelect.options].some((option) => option.value === autoMinutes)) {
      const node = el('option', '', `${autoMinutes}m`);
      node.value = autoMinutes;
      autoOffSelect.append(node);
    }
    autoOffSelect.value = autoMinutes;
  }
  autoOffSelect.disabled = busy;
};

const renderOffline = (message) => {
  showNote(message, true);
  dot.className = 'dot';
  pill.className = 'pill off';
  pill.textContent = 'Offline';
  serviceButton.textContent = 'Start server';
  serviceButton.onclick = () => { void runAction('start', null, serviceButton); };
  serviceButton.disabled = busy;
  stopButton.disabled = true;
  autoOffSelect.disabled = busy;
};

const poll = async () => {
  if (document.hidden || root.getBoundingClientRect().width === 0) return;
  try {
    const result = await host.serviceRequest({ method: 'GET', path: '/state' });
    if (result.status !== 200) {
      renderOffline('The Basalt service answered with an error.');
      return;
    }
    showNote('');
    render(JSON.parse(result.body));
    if (details.open) await loadLogs();
  } catch (error) {
    renderOffline(failureText(error));
  }
};

const loadLogs = async () => {
  try {
    const result = await host.serviceRequest({ method: 'GET', path: '/logs?lines=80' });
    if (result.status !== 200) return;
    const body = JSON.parse(result.body);
    const lines = [...(body.service ?? []).slice(-5), ...(body.server ?? [])];
    pre.textContent = lines.length ? lines.join('\n') : 'No log lines yet.';
  } catch {
    pre.textContent = 'Could not read the logs.';
  }
};

const openUi = async () => {
  try {
    await host.openUrl('http://127.0.0.1:8080');
  } catch {
    showNote('Could not open the Basalt page.', true);
  }
};

const runAction = async (action, model, node, extra) => {
  busy = true;
  const isButton = node.tagName === 'BUTTON' && !node.classList.contains('toggle');
  const label = isButton ? node.textContent : '';
  if (isButton) node.textContent = action === 'load' ? 'Loading\u2026' : 'Working\u2026';
  if (lastState) render(lastState);
  showNote(action === 'load' ? `Loading ${model ?? 'the model'}\u2026` : 'Working\u2026');
  try {
    const payload = { action, ...(model ? { model } : {}), ...(extra ?? {}) };
    const result = await host.serviceRequest({ method: 'POST', path: '/action', body: JSON.stringify(payload) });
    const body = result.status === 200 ? JSON.parse(result.body) : { ok: false, message: 'The service refused the action.' };
    if (body.ok && (action === 'kv' || action === 'preset') && model) dirtyKv.add(model);
    showNote(body.message ?? '', body.ok !== true);
    void host.toast({ kind: body.ok ? 'success' : 'error', message: body.message ?? (body.ok ? 'Done' : 'Failed') });
  } catch (error) {
    const message = failureText(error);
    showNote(message, true);
    void host.toast({ kind: 'error', message });
  } finally {
    busy = false;
    if (isButton) node.textContent = label;
    modelsSignature = 'init';
    await poll();
  }
};

const confirmable = (key, node, action, model, extra, label) => {
  const now = Date.now();
  if (armedKey === key && now < armedUntil) {
    armedKey = null;
    return runAction(action, model, node, extra);
  }
  armedKey = key;
  armedUntil = now + 4000;
  const oldLabel = node.textContent;
  node.textContent = label;
  showNote('Click again to confirm');
  void host.toast({ kind: 'info', message: 'Click again to confirm' });
  setTimeout(() => {
    if (armedKey === key) {
      armedKey = null;
      node.textContent = oldLabel;
      showNote('');
    }
  }, 4100);
  return Promise.resolve();
};

summary.addEventListener('click', () => {
  if (details.open) void loadLogs();
});

host.onReady((context) => {
  applyHostReady(context, document.documentElement);
  storageOpts = context.features?.deviceStorage === true ? { scope: 'device' } : undefined;
  if (!uiLoaded) {
    uiLoaded = true;
    void loadUI().then(() => {
      applyDensity();
      modelsSignature = 'init';
      if (lastState) render(lastState);
    });
  }
});

setInterval(() => { void poll(); }, POLL_MS);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) void poll();
});
void poll();

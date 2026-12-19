// Basalt autostart hook for OpenCode, shipped with the Basalt OpenChamber extension.
//
// When a chat request resolves to a model of the local `basalt` provider, this
// plugin makes sure the Basalt server is up before the request goes out: if
// /health does not answer, it starts the background loop (basalt-service.vbs)
// and waits for the server. The model itself is loaded by Basalt's lazy mode
// on the request that follows, so the chat simply takes ~20 s longer the
// first time after the server was stopped or auto-shut-down.
//
// Where Basalt lives: BASALT_DIR, else the default below. The health URL:
// BASALT_URL, else http://127.0.0.1:8080.
import { spawn } from 'node:child_process';
import path from 'node:path';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const basaltDir = () => process.env.BASALT_DIR || 'E:\\AI\\Software\\Basalt';
const baseUrl = () => (process.env.BASALT_URL || 'http://127.0.0.1:8080').replace(/\/+$/, '');
const serviceVbs = () => process.env.BASALT_SERVICE_VBS || path.join(basaltDir(), 'basalt-service.vbs');
const ensureTimeoutMs = () => {
  const value = Number(process.env.BASALT_ENSURE_TIMEOUT_MS || 30000);
  return Number.isFinite(value) && value > 0 ? value : 30000;
};

const healthy = async () => {
  try {
    const response = await fetch(baseUrl() + '/health', { signal: AbortSignal.timeout(2000) });
    return response.ok;
  } catch {
    return false;
  }
};

let ensuring = null;
const ensureBasalt = async () => {
  if (await healthy()) return true;
  if (!ensuring) {
    ensuring = (async () => {
      try {
        const child = spawn('wscript.exe', [serviceVbs()], {
          cwd: basaltDir(),
          detached: true,
          stdio: 'ignore',
          windowsHide: true,
        });
        child.unref();
      } catch {
        return false;
      }
      const deadline = Date.now() + ensureTimeoutMs();
      while (Date.now() < deadline) {
        if (await healthy()) return true;
        await delay(500);
      }
      return false;
    })().finally(() => {
      ensuring = null;
    });
  }
  return ensuring;
};

const plugin = {
  id: 'basalt-autostart',
  async setup(ctx) {
    const registration = await ctx.session.hook(
      'experimental.model.resolve',
      async (event) => {
        try {
          if (event?.model?.providerID === 'basalt') await ensureBasalt();
        } catch {
          // Never block a chat request on the autostart check itself.
        }
      },
      { providerID: 'basalt' },
    );
    return async () => {
      await registration.dispose();
    };
  },
};

export default plugin;

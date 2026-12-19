# Basalt panel for OpenChamber

Watches and controls the local [Basalt](https://basalt.jgulfo.com) inference server from the OpenChamber rail.

## What it shows

- Model state: loaded, loading (percent) or unloaded, and the model name with its context.
- VRAM in use on the card, with a bar; the card's temperature.
- Decode speed of the last request, request count, server uptime.
- The models the server lists (`GET /v1/models`) and which one is loaded, each with the directory its pack
  lives in shown quietly next to its name, plus a quiet meta line (file size, saved context, KV format).
  Cards fold away with the chevron at the left of the header (name, directory, status and the on/off
  toggle stay visible); when a model starts loading or finishes loading, its card opens and the rest fold.
  Header controls search and sort the list (loading/loaded first, favorites next, then name), a star toggle
  next to the search shows favorites only, Expand all /
  Collapse all fold everything, and a density toggle switches a compact layout. Collapsed state, open
  notes, favorites and density persist per device when the host supports it.
  Built-in notes describe the models set up here; `Edit` on a model opens a small form to change any field,
  `Add description` adds one to an unknown model, and `Reset` drops your text and returns to the built-in
  note. Notes you save live in `<Basalt folder>/models-notes.json` (one object per model id); the file can
  be edited by hand too, and `Copy notes` puts it on the clipboard.
- The tail of `logs/server.log`, `logs/service.log` and the panel's own `logs/panel-actions.log`.
- Config backups (`basalt_config.json.bak*`) with one-click Restore; the current config is saved first.
- A **Basalt** section in Work Status with the same numbers at a glance.

## What it does

| Control | Effect |
| --- | --- |
| On/off toggle on a model row | on: `POST /v1/load` with `{"model": "<id>"}`, off: `POST /v1/unload`; a busy switch means the model is loading. Unloading while a request runs needs a second click |
| Chat autostart (bundled OpenCode plugin) | when a chat request resolves to a `basalt` model, the plugin starts the server loop if `/health` is down and waits for it; Basalt then lazy-loads the selected model on the request itself. Needs the **Add a plugin to OpenCode** permission |
| Preset buttons (Fast / Balanced / Long context) | write `max-context` and `kv` for the entry in one go (Mistral presets use fp8); saved, applied after Restart |
| Idle unload / Slots selects | write `idle-unload` seconds and `max-running` for the entry; Mistral 5 Nano is kept at 1 slot (parallel slots are not confirmed for it in the docs) |
| KV select | only formats the model's architecture accepts (Mistral: fp8/int8; Glimmer: fp16/int8/fp8/nvfp4; Qwen: fp16/int8/nvfp4 and the experimental ones) |
| Restore on a config backup | copies the backup over `basalt_config.json` after saving the current one as `.bak-before-restore-*`; restart to apply |
| The 128k / 256k / 512k select on a model row | writes `max-context` for that entry of `basalt_config.json` (a `.bak-context` copy first); the server reads it at start, so the panel says "press Restart server" until the running window matches |
| The fp16 / int8 / nvfp4 select on a model row | writes `kv` for that entry the same way; the panel marks the model until the next restart, since the running format is not reported by the API |
| Add N to OpenChamber | appears when Basalt serves a model the OpenCode config does not list; rewrites only `providers.basalt.models` in `~/.config/opencode/opencode.jsonc`, keeping comments and the fields of models already there, and leaves a `.bak-basalt-sync` copy first |
| Start / Restart server | runs `basalt-service.vbs` (or `stop-basalt.cmd` first), then waits for `/health` |
| Auto-off select | stops the whole server process after the chosen idle time (0 = off); saved in `<Basalt folder>/panel-settings.json`, checked by the service every 30 s, never while a request runs. The countdown runs from the last request; when the last loaded model is unloaded it restarts from that moment, and with no model loaded it falls back to the server's own idle time. **On unload** stops the server right after the model is unloaded (and does nothing while no unload was observed) |
| Stop server | runs `stop-basalt.cmd`: ends the restart loop, the server and the engine |
| Open Basalt UI | opens http://127.0.0.1:8080 in the desktop browser panel |

Every entry of `models` in `basalt_config.json` is a row, so several packs in the config give a model
picker: the switch on the loaded model is on, the others are off (the server parks or starts them as its
own router does). With one entry the list has one row.

## Where it looks

- Basalt folder: `BASALT_DIR`, else `E:\AI\Software\Basalt`
  (it needs `basalt-service.vbs`, `stop-basalt.cmd` and `logs\`).
- Server address: `BASALT_URL`, else `http://127.0.0.1:8080`.

Both are environment variables of the OpenChamber server, so a different install means setting
`BASALT_DIR` before OpenChamber starts.

## Install and permissions

Folder install: Settings -> Extensions -> paste the absolute path of this folder -> Add.

The extension asks for one permission, **Run a local service** - the small Node process that reads the
server over HTTP and starts/stops it. Until it is approved the panel shows
"Allow the local service for Basalt in Settings -> Extensions.".

## Build

The bundles are committed, so an install needs no build. After editing `src/`:

```bash
npm install --no-save esbuild@0.25 @openchamber/sdk@2.4.0
node scripts/build.mjs
```

The panel and status frames are sandboxed iframes: esbuild emits one classic IIFE each with the SDK
bundled in. Keep `engines.openchamber` at or below the OpenChamber version you run: the manifest's
`panel.mobile` must be `true` or absent (a `false` is rejected by the manifest schema).

## Files

| Path | What |
| --- | --- |
| `package.json` | the OpenChamber manifest: panel, status section, service |
| `panel/` | the rail panel (built `main.js` + `index.html`) |
| `status/` | the Work Status frame for hosts that draw sections from a page |
| `service/main.js` | the local service: `/state`, `/status`, `/logs`, `POST /action` |
| `src/` | sources of both frames |
| `scripts/build.mjs` | esbuild build |

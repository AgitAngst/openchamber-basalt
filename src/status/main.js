// Work Status section for hosts that draw extension sections from a frame
// (older than the `statusSection.source` support). Newer hosts fetch /status
// from the service and draw the same rows themselves.
import { connectHost, HostRequestError } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

const host = connectHost();
const root = document.querySelector('#root');
if (!root) throw new Error('Missing #root');

const style = document.createElement('style');
style.textContent = `
  html, body { margin: 0; background: transparent; color: var(--oc-fg); font: 12px/1.45 var(--oc-font); }
  #root { display: flex; flex-direction: column; gap: 4px; padding: 2px 2px 4px; }
  .row { display: flex; align-items: baseline; gap: 10px; padding: 1px 0; }
  .label { color: color-mix(in srgb, var(--oc-fg) 66%, transparent); min-width: 56px; font-weight: 600; }
  .value { flex: 1; text-align: right; font-variant-numeric: tabular-nums; color: var(--oc-fg); font-weight: 600;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .note { color: color-mix(in srgb, var(--oc-fg) 76%, transparent); line-height: 1.45; }
  .note.error { color: var(--oc-error); font-weight: 600; }
`;
document.head.append(style);

const poll = async () => {
  if (document.hidden) return;
  try {
    const result = await host.serviceRequest({ method: 'GET', path: '/status' });
    if (result.status !== 200) return;
    const view = JSON.parse(result.body);
    root.replaceChildren();
    for (const row of view.rows ?? []) {
      if (row.kind === 'note') {
        const line = document.createElement('div');
        line.className = row.tone === 'warning' || row.tone === 'error' ? 'note error' : 'note';
        line.textContent = row.text;
        root.append(line);
        continue;
      }
      const line = document.createElement('div');
      line.className = 'row';
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = row.label ?? '';
      const value = document.createElement('span');
      value.className = 'value';
      value.textContent = row.value ?? '';
      if (row.tooltip) line.title = row.tooltip;
      line.append(label, value);
      root.append(line);
    }
  } catch (error) {
    root.replaceChildren();
    const line = document.createElement('div');
    line.className = 'note error';
    line.textContent = error instanceof HostRequestError && (error.code === 'NO_SERVICE' || error.code === 'NOT_GRANTED')
      ? 'Allow the local service for Basalt in Settings \u2192 Extensions.'
      : 'Basalt is not reachable.';
    root.append(line);
  }
};

host.onReady((context) => { applyHostReady(context, document.documentElement); });
setInterval(() => { void poll(); }, 5000);
void poll();

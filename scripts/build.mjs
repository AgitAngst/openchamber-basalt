// Builds the two committed bundles. OpenChamber loads extensions without
// building them, so panel/main.js and status/main.js are checked in.
// The frames are sandboxed iframes: one classic IIFE each, SDK bundled in.
import { build } from 'esbuild';

const targets = [
  { entry: 'src/panel/main.js', out: 'panel/main.js' },
  { entry: 'src/status/main.js', out: 'status/main.js' },
];

for (const target of targets) {
  await build({
    entryPoints: [target.entry],
    outfile: target.out,
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    logLevel: 'info',
  });
}

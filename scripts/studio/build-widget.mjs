import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
const bundle = await build({
  entryPoints: ["scripts/studio/widget.mjs"],
  format: "iife",
  platform: "browser",
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
});
const js = bundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
await mkdir(".studio-generated", { recursive: true });
await writeFile(
  ".studio-generated/widget.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Studio placement</title>
<style>:root{color-scheme:light dark}body{font:16px/1.55 system-ui;margin:16px}h2{margin:0}output{display:block;white-space:pre-line;margin:12px 0}input,button{font:inherit;padding:.35rem}input{width:6rem}</style>
<h2>Studio placement</h2><output aria-live="polite">Waiting for the measured space…</output><div id="controls" hidden><label>Desk width (mm) <input type="number" required min="1" max="5000" step="1"></label> <button type="button">Recalculate</button></div><script>${js}</script></html>`,
);

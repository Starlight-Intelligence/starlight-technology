// Runs after `vinext build`.
import { appendFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";
import config from "../next.config.ts";

// 1. Static assets are answered without the Worker, so headers() in next.config.ts does not
// reach them. Repeat it in the _headers file that vinext writes.
const [rule, ...rest] = await config.headers();
if (rule?.source !== "/:path*" || rest.length) throw new Error("next.config.ts headers changed; update cloudflare/headers.mjs");
const lines = rule.headers.map(({ key, value }) => `  ${key}: ${value}`);
appendFileSync("dist/client/_headers", ["", "/*", ...lines, "  Strict-Transport-Security: max-age=63072000", ""].join("\n"));

// 2. vinext serves pictures unresized without a paid optimizer. Make the WebP copies that
// next/image would ask for; cloudflare/worker.ts answers /_next/image with them.
const widths = [32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];
for (const file of readdirSync("dist/client/images", { recursive: true })) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  for (const width of widths) {
    const out = `dist/client/_resized/images/${file}.${width}.webp`;
    mkdirSync(dirname(out), { recursive: true });
    await sharp(`dist/client/images/${file}`).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(out);
  }
}

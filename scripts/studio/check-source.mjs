// Only Starlight-owned editorial content. No redirects, arbitrary URLs or
// merchant scraping. A changed digest requests review and never edits evidence.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
const expected = JSON.parse(
  await readFile(
    new URL("../../data/editorial/studio-source-monitor.json", import.meta.url),
  ),
);
const response = await fetch(expected.url, {
  redirect: "error",
  signal: AbortSignal.timeout(20000),
});
if (!response.ok) throw new Error(`Source returned ${response.status}`);
const html = await response.text();
const heading = html
  .match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/i)?.[1]
  ?.replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();
const canonical = html.match(
  /<link\b(?=[^>]*\brel="canonical")(?=[^>]*\bhref="([^"]+)")[^>]*>/i,
)?.[1];
if (!heading || canonical !== expected.url)
  throw new Error("Heading or canonical identity needs review.");
const digest = createHash("sha256")
  .update(JSON.stringify([canonical, heading]))
  .digest("hex");
console.log(
  JSON.stringify({
    url: canonical,
    heading,
    digest,
    status: digest === expected.sha256 ? "unchanged" : "review",
    observedAt: new Date().toISOString(),
  }),
);
if (digest !== expected.sha256) process.exitCode = 1;

// Cloudflare build only (`pnpm build:cloudflare`). Vercel runs `next build` and never reads this.
import { fileURLToPath } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import vinext from "vinext";
import { defineConfig } from "vite";

const noAnalytics = fileURLToPath(new URL("./cloudflare/no-analytics.tsx", import.meta.url));

export default defineConfig({
  define: {
    "process.env.STARLIGHT_ON_CLOUDFLARE": JSON.stringify("1"),
    // src/lib/hardware-catalog.ts serves local research records unless this says production.
    // The deployed Worker is production, so without the store it must say "unavailable".
    "process.env.VERCEL_ENV": JSON.stringify("production"),
  },
  resolve: {
    alias: {
      "@vercel/analytics/next": noAnalytics,
      "@vercel/speed-insights/next": noAnalytics,
    },
  },
  plugins: [vinext(), cloudflare({ viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] } })],
});

# Moving starlight.technology to Cloudflare Workers

Prepared 26 December 2026. Nothing is deployed and no domain, DNS or dashboard setting was touched.

## Shape and why

Shape B, vinext 1.4.9. The shop, disclosure, checkout, gaming and workstation pages render on
request, so a static export (A) would change what they do. `vinext check` reported 96%, no issues
(one partial: `reactStrictMode`). C was not needed.

## Commands (repository root, Node 24)

- Build: `pnpm run build:cloudflare`
- Deploy: `pnpm dlx wrangler@4.176.1 deploy -c dist/server/wrangler.json`

`vercel.json` and `pnpm build` are unchanged. `workers/hardware/` is a separate Worker and is not
touched.

## What the Cloudflare build does differently

- `vite.config.mts` fixes `VERCEL_ENV` to `production`, so a missing hardware store says
  "temporarily unavailable" instead of showing local research records.
- Vercel Analytics and Speed Insights are left out. Cloudflare Web Analytics is on for this domain
  with automatic install, and `/privacy` names it. Turning it off means editing that sentence.
- Pictures: vinext serves them unresized (one card image was 353 KB against 45 KB from Next).
  `cloudflare/after-build.mjs` makes WebP copies and `cloudflare/worker.ts` answers `/_next/image`
  with them. The five product pictures then weigh the same as from `next start`. No paid binding.
- `cloudflare/after-build.mjs` repeats the `next.config.ts` headers for static assets.
- The Worker adds `Strict-Transport-Security`.

## Proof results

- `pnpm lint`, `pnpm typecheck`, `pnpm build`: pass. `pnpm test`: 82 vitest and 14 node tests pass.
  `scripts/editorial/plan.test.mjs`: 13 pass.
- Clean `pnpm install --frozen-lockfile` and `build:cloudflare`: pass.
- `wrangler deploy --dry-run`: 3836 KiB, 1342 KiB compressed.
- `next start` (with `VERCEL_ENV=production`) against `wrangler dev`: 93 requests, 1 status
  difference: `OPTIONS /shop` is 400 under Next and 200 here.
- With a local stand-in store, the Worker read both `HARDWARE_SUPABASE_*` values at run time and
  sent the catalog request.
- Screenshots of `/shop`, one product page and `/workstation-lab` look the same, with no console
  errors on the Cloudflare copy.
- Other differences: `Vary` headers; `/_next/image` sends `Vary: Accept`; `/icon` link tag on some
  pages; the two social images wrap text slightly differently (one headline takes a line less).
- Not run: the real store, a real payment link, the Playwright design evidence, `compare-sites`,
  `@codex review`, a test address.

## Secrets and variables

Set on the Worker (run time). Without them the feature stays closed. None of the values is in this
repository.

| Name | Read in |
|---|---|
| `HARDWARE_SUPABASE_URL` | `src/lib/hardware-catalog.ts` |
| `HARDWARE_SUPABASE_PUBLISHABLE_KEY` | `src/lib/hardware-catalog.ts` |
| `NEXT_PUBLIC_POLAR_TECH_STUDIO_URL`, `NEXT_PUBLIC_POLAR_TECH_OPS_URL`, `NEXT_PUBLIC_POLAR_BLUEPRINT_URL`, `NEXT_PUBLIC_POLAR_STACK_AUDIT_URL`, `NEXT_PUBLIC_POLAR_INFRASTRUCTURE_BLUEPRINT_URL` | `src/lib/products.ts` |
| `STARLIGHT_AFFILIATE_AIRALO_US_URL`, `_DGX_SPARK_URL`, `_IPHONE_17_NL_URL`, `_MAC_STUDIO_URL`, `_MINISFORUM_URL`, `_RODE_MICRO_LIGHTNING_URL`, `_RODE_MICRO_USB_C_URL`, `_RODE_URL`, `_RTX_5090_URL`, `_SAMSUNG_SSD_URL`, `_STREAM_DECK_URL`, `_UGREEN_NAS_URL` (each prefixed `STARLIGHT_AFFILIATE`) | `src/lib/shop-offers.ts` |

Copy whichever of these the Vercel project has set. The dashboard was not inspected.

## Crons and redirects

None in the repository. Domain redirects set in the Vercel dashboard were not inspected.

## Switch-over steps (each needs Frank's yes)

The owner approved the move on 2 January 2027. `AGENTS.md` now names Workers Builds as the live
deploy path, so the Vercel project below is a way back, not a second path.

1. Connect one Workers Builds trigger to `main` with the commands above and Node 24.
2. Set the values above. Repeat the route checks and run `compare-sites`.
3. Add the Worker route on the proxied record. Removing it is the way back.
4. Keep the Vercel project for at least a week.

## Noticed, not fixed

- `next start` requests `/_vercel/...` scripts that only exist on Vercel (expected).
- `build:cloudflare` rewrites the tracked `next-env.d.ts` and `.next/types`. Do not commit that
  change. `pnpm typecheck` can then fail against an older Next build until `.next` is deleted or
  `pnpm build` runs again.

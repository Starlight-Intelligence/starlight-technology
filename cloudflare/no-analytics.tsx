// Vercel Web Analytics and Speed Insights only work on Vercel. vite.config.mts puts this in
// their place for the Cloudflare build, so no script is requested that would answer 404.
export function Analytics() {
  return null;
}

export const SpeedInsights = Analytics;

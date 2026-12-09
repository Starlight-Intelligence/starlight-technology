import { buildLlmsTxt } from '@/lib/agent-ready'
import config from '@/lib/agent-ready/config'

export const dynamic = 'force-static'
export const revalidate = 3600

export function GET() {
  return new Response(buildLlmsTxt(config), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}

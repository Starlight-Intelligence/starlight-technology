/**
 * llms.txt (AR-READ-07).
 *
 * The measured detail that shapes this file: 86% of llms.txt fetches arrive
 * through a link, not a guess. A file nothing points to is a file nothing
 * fetches, so `llmsLinkTag()` must be rendered into the page head as well.
 */

function priceLine(manifest) {
  const p = manifest.pricing || {}
  if (p.model === 'free') return 'Free. No account required.'
  if (p.model === 'none') return 'Nothing is sold on this site.'
  if (p.model === 'quote') {
    return p.note || 'Priced per engagement; no public list price. Ask for a scoped quote.'
  }
  const cur = p.currency || 'EUR'
  const sym = cur === 'USD' ? '$' : cur === 'GBP' ? '£' : '€'
  const parts = []
  if (p.freeTier) parts.push('Free tier available')
  if (Array.isArray(p.plans) && p.plans.length) {
    for (const plan of p.plans) {
      if (plan.price == null) continue
      parts.push(`${plan.name} ${sym}${plan.price}${plan.period ? `/${plan.period}` : ''}${plan.limits ? ` (${plan.limits})` : ''}`)
    }
  } else if (p.fromPrice != null) {
    parts.push(`From ${sym}${p.fromPrice}${p.period ? `/${p.period}` : ''}`)
  }
  if (p.note) parts.push(p.note)
  return parts.join('. ') + (parts.length ? '.' : '')
}

export function renderLlmsTxt(manifest) {
  const m = manifest
  const out = []
  out.push(`# ${m.name}`)
  out.push('')
  out.push(`> ${m.oneLiner}`)
  out.push('')
  out.push(`Canonical: ${m.canonical}`)
  if (m.brand) out.push(`Brand: ${m.brand}`)
  if (m.entity?.founder) out.push(`Built by ${m.entity.founder}${m.entity.location ? `, ${m.entity.location}` : ''}.`)
  if (m.status && m.status !== 'live') out.push(`Status: ${m.status}. No checkout until the product passes its release gate.`)
  out.push('')

  out.push('## What this is')
  out.push('')
  out.push(m.answer.what)
  out.push('')
  out.push(`Who it is for: ${m.answer.who}`)
  if (m.answer.notFor) out.push(`Not for: ${m.answer.notFor}`)
  out.push('')

  out.push('## Price')
  out.push('')
  out.push(priceLine(m))
  out.push('')

  out.push('## How to start')
  out.push('')
  for (const s of m.answer.start) out.push(`- ${s}`)
  if (m.answer.setupTime) out.push(`- Time to first result: ${m.answer.setupTime}`)
  out.push('')

  if (m.answer.limits?.length) {
    out.push('## Limits')
    out.push('')
    for (const l of m.answer.limits) out.push(`- ${l}`)
    out.push('')
  }

  if (m.agent && (m.agent.mcp || m.agent.cli || m.agent.openapi)) {
    out.push('## Act on this site')
    out.push('')
    if (m.agent.mcp) out.push(`- MCP server: ${m.agent.mcp}`)
    if (m.agent.serverCard) out.push(`- MCP server card: ${m.agent.serverCard}`)
    if (m.agent.cli) out.push(`- CLI: ${m.agent.cli}`)
    if (m.agent.openapi) out.push(`- OpenAPI: ${m.agent.openapi}`)
    out.push(`- Auth: ${m.agent.auth || 'none'}`)
    if (m.agent.actions?.length) out.push(`- Actions: ${m.agent.actions.join(', ')}`)
    out.push('')
  }

  const groups = new Map()
  for (const link of m.links || []) {
    const g = link.group || 'Pages'
    if (!groups.has(g)) groups.set(g, [])
    groups.get(g).push(link)
  }
  for (const [group, links] of groups) {
    out.push(`## ${group}`)
    out.push('')
    for (const l of links) {
      const href = /^https?:/.test(l.href) ? l.href : `${m.canonical}${l.href}`
      out.push(`- [${l.title}](${href})${l.description ? `: ${l.description}` : ''}`)
    }
    out.push('')
  }

  if (m.faq?.length) {
    out.push('## Questions this site answers')
    out.push('')
    for (const f of m.faq) {
      out.push(`### ${f.q}`)
      out.push('')
      out.push(f.a)
      out.push('')
    }
  }

  out.push('---')
  out.push(`Generated from packages/ax/sites/${m.id}.json. Facts on ${m.canonical} are authoritative; this file only indexes them.`)
  return out.join('\n') + '\n'
}

/** The head tags that make the file reachable. Render into `<head>`. */
export function llmsLinkTags(manifest) {
  return [
    `<link rel="alternate" type="text/plain" href="${manifest.canonical}/llms.txt" title="llms.txt" />`,
    `<link rel="ai-catalog" href="${manifest.canonical}/.well-known/ai-catalog.json" />`,
  ].join('\n')
}

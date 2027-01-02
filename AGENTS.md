# Starlight Technology Repository Instructions

## Architecture Stack (canonical)

Before recommending or choosing technology, hosting, AI gateways, agent runtimes, databases, or storage:

1. Fetch and follow the living document:  
   https://github.com/frankxai/frankx-starlight-command/blob/main/ARCHITECTURE-STACK.md
2. Use the Architectural Checker prompt inside that file for any new surface.
3. Record repo-specific exceptions as short ADRs and link them back to the canonical file.
4. Do not invent a parallel stack doctrine in this repo.

## Product

Starlight Technology is the buying-intelligence and complete-system design platform for AI-native creators and small teams. The initial campaign is AI Creator Studio.

## Workspace

- Canonical repo: `C:/Users/frank/starlight/repos/starlight-technology`
- Never use `C:/Users/frank/universe`.
- Never recursively search `C:/`, `C:/Users/frank`, home, Desktop, Documents, Downloads, OneDrive, This PC, or Phone/MTP paths. Restrict all searches to this repo or another explicit leaf.
- Before writes, verify Git top-level, origin, and branch.

## Product boundaries

- `frankx.ai/stack` owns Frank's personal “what I use and why” content.
- This repo owns market-wide comparisons, complete builds, evidence records, decision models, and regional offer intelligence.
- Do not duplicate FrankX articles or present research-only conclusions as hands-on testing.
- Do not publish prices without a verification timestamp and merchant-policy-compliant source.

## Engineering

- Next.js App Router, TypeScript strict mode, server-first components.
- Keep product/editorial data typed and source-backed.
- Prefer static generation and ISR; do not call merchant APIs during page requests.
- Do not add databases, paid services, tracking vendors, account systems, or merchant feeds before an explicit product need and cost/privacy decision.
- No secrets in Git. Never inspect or print `.env` values.
- Run `pnpm verify` before handoff.

## Design

Apply the Starlight design pack and the estate premium asset gate. The first viewport must show a real decision object or system artifact, not generic gradients, node/orbit imagery, fake dashboards, or decorative glass cards. Use clear hierarchy, restrained motion, reduced-motion support, keyboard focus, and intentional mobile composition.

Important visual changes require `design-loop-evidence.json`, desktop/mobile inspection, and a score of at least 26/30.

## GitOps

- Draft-first PRs.
- Group meaningful changes; do not push tiny churn.
- Verify locally before triggering a deploy.
- One live deploy path: Cloudflare Workers Builds from `main` (`docs/cloudflare-move.md`), decided by the owner on 2 January 2027. Vercel keeps its last deployment as the way back and handles the www redirect; it does not serve the live host.
- Do not merge or promote production without verified gates.

## Frontier experience

For product interfaces, editorial work and media, read the [Frontier Experience Constitution](https://github.com/Starlight-Intelligence/starlight-design-intelligence/blob/35c96d7fb4a75d879a92756e03ab5018228eea27/portfolio/frontier-experience-constitution.md), the [Starlight Technology design pack](https://github.com/Starlight-Intelligence/starlight-design-intelligence/blob/35c96d7fb4a75d879a92756e03ab5018228eea27/brand-packs/starlight-technology/DESIGN.md) and the relevant task in the [skill registry](https://github.com/Starlight-Intelligence/starlight-design-intelligence/blob/35c96d7fb4a75d879a92756e03ab5018228eea27/SKILLS.md#frontier-experience-routing).

For a buying comparison, change one assumption and inspect how the recommendation changes. Verify the source, observation date and limitations. Attach the tested route, candidate revision and responsive evidence to the PR. The existing product, asset and release owners retain their decisions.

## Skill spine

Four owned skills are canonical. Read on demand, never inlined.

- `ambition` - sizes the work before any work starts.
- `spec-spine` - the only spec entry point; acceptance criteria a stranger can check.
- `outside-judge` - the only authority on done; rung 1 (reading the diff) is not evidence.
- `agent-loop` - PLAN -> BUILD -> VERIFY -> RECORD with a state file at `.loop/<slug>.md`.

Ambition raises the standard, not the permissions. Money, credentials, publish, merge and delete stay with Frank.

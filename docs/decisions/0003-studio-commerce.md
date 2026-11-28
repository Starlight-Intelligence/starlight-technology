# Studio Architect and research commerce

29 November 2026. Extends ADRs 0001 and 0002. The first decision is whether a Mac Studio, DGX Spark, or both fit on the buyer's measured surface. A JSON plan carries its inputs, dimensions, manufacturer sources and limitations. No account, image upload or private room map is required.

| Responsibility | Existing owner | Interface |
|---|---|---|
| Chassis facts, offers, placement and field guide | Starlight Technology, this repository | Shop slugs, measured envelopes, permalink, JSON download, read-only Studio MCP |
| Project creation and media | [GenCreator](https://github.com/GenCreator-ai/gencreator.ai) | Consume the exported plan in an explicitly chosen creator project. This release does not write to GenCreator. |
| Personal equipment and experience | [FrankX](https://github.com/frankxai/frankx.ai-vercel-website) | Personal stack links to the measured decision. Hands-on claims require their own evidence. |
| Partner programme registry and commercial operations | [Affiliate Agent Skills](https://github.com/Agentic-Income/affiliate-agent-skills) and [Agentic Income](https://github.com/Agentic-Income/agenticincome) | Programme-issued URL, channel, disclosure and a dated permission review. Reconcile referrals with eligible transactions and refunds at the partner. |
| Personal space and goals | [Reality Architect](https://github.com/frankxai/realityarchitect) | Refer to a user-selected plan version. Cross-account sharing requires a user action. |
| Capability discovery and coordination | [Starlight Intelligence](https://github.com/Starlight-Intelligence/starlightintelligence.ai), Atlas and Command Center | Link to this service and its release evidence. Public clients receive the same product identifiers and verdicts. |
| Android capture | [Android build skills](https://github.com/Starlight-Intelligence/starlight-android) and [Ambient capture RFC](https://github.com/Starlight-Intelligence/starlight-command-center/issues/109) | The skills repository is tooling. The RFC concerns voice. Neither establishes a released equipment scanner. |

## Implementation and release

The Vercel application owns the interactive surface and public MCP endpoint at `/api/studio/mcp`. The app widget follows the [OpenAI Apps SDK server guidance](https://developers.openai.com/apps-sdk/build/mcp-server), [official examples](https://developers.openai.com/apps-sdk/build/examples) and [MCP Apps vanilla reference](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-vanillajs). The tool returns structured placement data and exposes a versioned UI resource. It has no commerce, identity, private project or camera permission. A ChatGPT directory release and a real phone AR session require independent host and device verification.

The existing shop resolver applies date and destination checks. Only the organic research guide is eligible for the reviewed Apify URL. Campaign-tagged guide requests fall back to ordinary links. Never use the referral in paid promotion. The Vercel custom event records an outbound interaction. The partner statement owns commissions. Hardware merchant approvals and paid digital checkout gates stay independently scoped. A download is a free owned product, and does not establish a paid sale.

A successful production deployment triggers a check of an owned editorial page. The weekly fallback handles a remote change without a source deployment. The job validates canonical identity and a heading digest. Failures appear in GitHub Actions for editorial review. Retries have no commercial side effects. Source availability, specification changes, offer expiry and partner reapproval are distinct signals. Hardware intake, regional feeds and seller state continue to use ADR 0002. Never renew approval from URL availability.

## Spatial and inference decisions

Use [Model Viewer](https://modelviewer.dev/examples/augmentedreality/) for measured, on-demand GLBs and Android placement on supported hosts. Envelopes are generated from millimetres in metres, with a grounded origin. User allowances are planning estimates. [React Three Fiber](https://r3f.docs.pmnd.rs/advanced/scaling-performance) earns adoption when editing multiple movable objects, camera paths and scene undo are required. Use demand rendering and benchmark against the viewer on the same low-memory phone. [OpenUSD](https://openusd.org/release/intro.html) becomes an authoring interchange when assets have layers, variants or CAD lineage. Keep mobile delivery in glTF.

The native capture gate is a photographed equipment label, locally extracted model identifier, user confirmation and one matched catalog record. Test ambiguous and unknown labels, permission denial and deletion on physical devices. [ARCore Augmented Images](https://developers.google.com/ar/develop/augmented-images) tracks known planar images. Arbitrary equipment identification needs a separately evaluated OCR/model pipeline. Android capture projects may persist after explicit save. Keep photographs local unless a user initiates transfer.

Borrow deterministic retrieval and tool permissions from [NVIDIA Retail Shopping Assistant](https://build.nvidia.com/nvidia/retail-shopping-assistant). The [Retail Agentic Commerce blueprint](https://github.com/NVIDIA-AI-Blueprints/Retail-Agentic-Commerce) models merchant checkout and delegated payments. The affiliate path hands the visitor to the partner. ACP/UCP is an evaluation for an owned, fulfilled SKU.

| Candidate | Decision and comparison workload |
|---|---|
| NIM and Nemotron | Evaluate hosted recognition against local barcode/OCR on labelled devices, with an unknown class. Measure exact SKU precision, abstention, p95 latency and cost per confirmed match. |
| NeMo | Consider tuning only after a consented labelled set and repeated baseline failures exist. Hold out unseen models and lighting conditions. |
| RTX and Omniverse | Compare measured scene open time, frame time, memory and placement accuracy for a real complex studio against on-demand web rendering. Record asset preparation hours and conversion lift. |
| Dedicated GPU | Require an advantage on the held-out workload and positive contribution after sustained utilization, hosting and operations. The present fit calculation uses arithmetic. |

Local reference measurement used Node 24, 1,000 warm-ups and 10,000 placements with widths cycling from 370 to 374 mm. Six thousand fit. Median compute time was 0.85 µs and p95 was 1.40 µs. This is an in-process microbenchmark, excluding HTTP, device rendering and model recognition. There was no inference call or GPU purchase.

## Reproduction

Install the locked dependencies with Node 24 and pnpm 10.15.1. Run `pnpm verify` and `node --test scripts/editorial/plan.test.mjs`. Start the resulting build and run `node scripts/studio/verify-mcp.mjs https://<deployment>/api/studio/mcp`. Run `node scripts/studio/check-source.mjs` to verify the owned source. To reproduce geometry, run `node scripts/studio/build-models.mjs` and compare the committed GLBs.

The native Git integration owns deployment. Validate preview, compare the currently serving revision with main, and verify the immutable artifact before production promotion. Roll back using the previous READY production deployment. Provider traffic, settlements, refunds, billed infrastructure and recognised revenue require their own receipts.

import {
  McpServer,
  WebStandardStreamableHTTPServerTransport,
} from "@modelcontextprotocol/server";
import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { bounds, configurations, studioPlan } from "@/lib/studio/plan";

export const runtime = "nodejs";
const uri = "ui://starlight/studio-placement-v1.html";
const integer = ([min, max]: readonly [number, number]) =>
  z.number().int().min(min).max(max);

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return new Response("Origin denied", { status: 403 });
  const server = new McpServer({
    name: "starlight-studio-architect",
    version: "1.0.0",
  });
  registerAppTool(
    server,
    "plan_studio_placement",
    {
      title: "Check a studio placement",
      description:
        "Use this when comparing a Mac Studio or DGX Spark footprint against a measured desk. All lengths and user-selected allowances are in millimetres.",
      inputSchema: z.object({
        configuration: z.enum(configurations),
        widthMm: integer(bounds.widthMm),
        depthMm: integer(bounds.depthMm),
        rearMm: integer(bounds.rearMm),
        gapMm: integer(bounds.gapMm),
      }),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        openWorldHint: false,
        idempotentHint: true,
      },
      _meta: { ui: { resourceUri: uri }, "openai/outputTemplate": uri },
    },
    async (input) => {
      const result = studioPlan(input);
      return {
        structuredContent: result,
        content: [
          {
            type: "text",
            text: `${result.fits ? "Fits" : "Exceeds the desk"}: ${result.requiredWidthMm} × ${result.requiredDepthMm} mm required. ${result.limitation}`,
          },
        ],
      };
    },
  );
  registerAppResource(
    server,
    "Studio placement",
    uri,
    { mimeType: RESOURCE_MIME_TYPE },
    async () => ({
      contents: [
        {
          uri,
          mimeType: RESOURCE_MIME_TYPE,
          text: await readFile(
            join(process.cwd(), ".studio-generated", "widget.html"),
            "utf8",
          ),
          _meta: { ui: { csp: { connectDomains: [], resourceDomains: [] } } },
        },
      ],
    }),
  );
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  try {
    await server.connect(transport);
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}

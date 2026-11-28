import assert from "node:assert/strict";
import {
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client";
const endpoint = new URL(
  process.argv[2] || "http://127.0.0.1:3260/api/studio/mcp",
);
const client = new Client({ name: "studio-placement-check", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(endpoint));
try {
  const { tools } = await client.listTools();
  const tool = tools.find((t) => t.name === "plan_studio_placement");
  assert.equal(tool.annotations.readOnlyHint, true);
  const uri = tool._meta.ui.resourceUri;
  const listed = await client.listResources();
  assert(listed.resources.some((r) => r.uri === uri));
  const view = (await client.readResource({ uri })).contents[0];
  assert.equal(view.mimeType, "text/html;profile=mcp-app");
  assert(view.text.includes("Recalculate"));
  for (const [widthMm, fits] of [
    [371, false],
    [372, true],
  ]) {
    const result = await client.callTool({
      name: tool.name,
      arguments: {
        configuration: "pair",
        widthMm,
        depthMm: 257,
        rearMm: 60,
        gapMm: 25,
      },
    });
    assert.equal(result.structuredContent.fits, fits);
    assert.equal(result.structuredContent.equipment.length, 2);
  }
  console.log(
    "MCP initialization, discovery, two placements and widget resource passed.",
  );
} finally {
  await client.close();
}

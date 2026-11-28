import { App } from "@modelcontextprotocol/ext-apps";
const app = new App({ name: "Studio Architect", version: "1.0.0" });
const output = document.querySelector("output");
const field = document.querySelector("input");
const controls = document.getElementById("controls");
const recalculate = document.querySelector("button");
let input;
function show(result) {
  const plan = result.structuredContent;
  if (!plan?.equipment || !plan.input) {
    output.textContent = "No placement result available.";
    return;
  }
  input = plan.input;
  field.value = String(input.widthMm);
  output.textContent = [
    plan.fits ? "Fits the measured space" : "Exceeds the measured space",
    plan.equipment.map((x) => x.name).join(" + "),
    `Required: ${plan.requiredWidthMm} × ${plan.requiredDepthMm} mm`,
    `Width margin: ${plan.widthMarginMm} mm · Depth margin: ${plan.depthMarginMm} mm`,
    plan.limitation,
  ].join("\n");
  controls.hidden = false;
}
app.ontoolresult = show;
recalculate.addEventListener("click", async () => {
  if (!input || !field.reportValidity()) return;
  try {
    show(
      await app.callServerTool({
        name: "plan_studio_placement",
        arguments: { ...input, widthMm: field.valueAsNumber },
      }),
    );
  } catch {
    output.textContent =
      "Could not recalculate. Retry with the host connected.";
  }
});
app.connect().catch(() => {
  output.textContent = "Open this view inside a compatible MCP Apps host.";
});

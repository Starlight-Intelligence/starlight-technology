import dimensions from "./catalog.json";
import { shopProducts } from "../shop";

export const configurations = ["mac", "spark", "pair"] as const;
export type Configuration = (typeof configurations)[number];
export interface StudioInput {
  configuration: Configuration;
  widthMm: number;
  depthMm: number;
  rearMm: number;
  gapMm: number;
}
export const initialStudio: StudioInput = {
  configuration: "pair",
  widthMm: 450,
  depthMm: 300,
  rearMm: 60,
  gapMm: 25,
};
export const bounds = {
  widthMm: [1, 5000],
  depthMm: [1, 5000],
  rearMm: [0, 1000],
  gapMm: [0, 1000],
} as const;
export const envelopeSlugs = Object.keys(
  dimensions,
) as (keyof typeof dimensions)[];
const products = envelopeSlugs.map((slug) => {
  const item = shopProducts.find((product) => product.slug === slug);
  if (!item) throw new Error(`Missing shop product: ${slug}`);
  return { slug, name: item.name, ...dimensions[slug] };
});

export function studioPlan(input: StudioInput) {
  if (!configurations.includes(input.configuration))
    throw new Error("Unknown equipment configuration.");
  for (const [name, range] of Object.entries(bounds)) {
    const value = input[name as keyof typeof bounds];
    if (!Number.isInteger(value) || value < range[0] || value > range[1])
      throw new Error(`Invalid ${name}.`);
  }
  const equipment = products.filter(
    ({ slug }) =>
      input.configuration === "pair" ||
      slug ===
        (input.configuration === "spark"
          ? "nvidia-dgx-spark"
          : "apple-mac-studio"),
  );
  const requiredWidthMm =
    equipment.reduce((width, item) => width + item.widthMm, 0) +
    (equipment.length - 1) * input.gapMm;
  const requiredDepthMm =
    Math.max(...equipment.map((item) => item.depthMm)) + input.rearMm;
  const widthMarginMm = input.widthMm - requiredWidthMm;
  const depthMarginMm = input.depthMm - requiredDepthMm;
  return {
    schemaVersion: 1,
    input: { ...input },
    equipment,
    requiredWidthMm,
    requiredDepthMm,
    widthMarginMm,
    depthMarginMm,
    fits: widthMarginMm >= 0 && depthMarginMm >= 0,
    limitation:
      "Chassis footprint only. Rear and side allowances are your estimates. Verify ventilation, cable bends, shelf load and access before installation.",
  };
}

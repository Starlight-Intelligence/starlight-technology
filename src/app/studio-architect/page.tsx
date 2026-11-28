import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { shopPhotos } from "@/lib/shop-photos";
import { initialStudio, studioPlan, type StudioInput } from "@/lib/studio/plan";
import { Planner } from "./planner";
import css from "./studio.module.css";
export const metadata: Metadata = {
  title: "Studio Architect · desk fit planner",
  description:
    "Place a Mac Studio and DGX Spark on a measured surface, inspect the chassis at scale and export a sourced studio plan.",
  alternates: { canonical: "/studio-architect" },
};
export default async function StudioArchitect({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initial = { ...initialStudio };
  let invalid = false;
  for (const key of Object.keys(initial) as (keyof StudioInput)[]) {
    const value = params[key];
    if (value === undefined) continue;
    if (typeof value !== "string") {
      invalid = true;
      break;
    }
    if (key === "configuration")
      initial.configuration = value as StudioInput["configuration"];
    else initial[key] = /^\d+$/.test(value) ? Number(value) : NaN;
  }
  try {
    studioPlan(initial);
  } catch {
    invalid = true;
  }
  const photo = shopPhotos["nvidia-dgx-spark"];
  return (
    <div className="shell">
      <header className={css.mast}>
        <div className={css.header}>
          <p className="eyebrow">Studio Architect</p>
          <h1>Will it fit on your desk?</h1>
          <p>
            Compare two desktop compute systems at their published dimensions.
            Change the available space to see which arrangement works.
          </p>
        </div>
        <figure>
          <Image
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            sizes="(max-width: 760px) 100vw, 420px"
            priority
          />
          <figcaption>
            DGX Spark · <a href={photo.sourceUrl}>{photo.author}</a> ·{" "}
            <a href={photo.licenseUrl}>{photo.license}</a> · Cropped
          </figcaption>
        </figure>
      </header>
      {invalid && (
        <p role="status">
          This link contains invalid measurements. The starter configuration is
          shown.
        </p>
      )}
      <Planner initial={invalid ? initialStudio : initial} />
      <p className={css.footer}>
        <Link href="/guides/studio-source-monitor">
          How to keep a studio equipment list current →
        </Link>
      </p>
    </div>
  );
}

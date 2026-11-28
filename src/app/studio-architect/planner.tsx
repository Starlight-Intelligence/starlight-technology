"use client";
import { useState } from "react";
import Link from "next/link";
import {
  bounds,
  initialStudio,
  studioPlan,
  type Configuration,
  type StudioInput,
} from "@/lib/studio/plan";
import { Scene } from "./scene";
import css from "./studio.module.css";

const fields = {
  widthMm: "Usable width",
  depthMm: "Usable depth",
  rearMm: "Rear allowance",
  gapMm: "Gap between units",
} as const;
type Field = keyof typeof fields;
const keys = Object.keys(fields) as Field[];
export function Planner({
  initial = initialStudio,
}: {
  initial?: StudioInput;
}) {
  const [config, setConfig] = useState<Configuration>(initial.configuration);
  const [values, setValues] = useState(
    Object.fromEntries(keys.map((key) => [key, String(initial[key])])),
  );
  const [scene, setScene] = useState("");
  const activeKeys = keys.filter((k) => k !== "gapMm" || config === "pair");
  const valid = activeKeys.every(
    (key) =>
      /^\d+$/.test(values[key]) &&
      +values[key] >= bounds[key][0] &&
      +values[key] <= bounds[key][1],
  );
  const plan = valid
    ? studioPlan({
        configuration: config,
        widthMm: +values.widthMm,
        depthMm: +values.depthMm,
        gapMm: config === "pair" ? +values.gapMm : 0,
        rearMm: +values.rearMm,
      })
    : null;
  function save() {
    if (!plan) return;
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(plan, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "starlight-studio-plan.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <div className={css.grid}>
      <section className={css.card}>
        <h2>Set the space</h2>
        <label>
          Equipment
          <select
            aria-label="Equipment"
            value={config}
            onChange={(e) => {
              setConfig(e.target.value as Configuration);
              setScene("");
            }}
          >
            <option value="pair">Mac Studio + DGX Spark</option>
            <option value="mac">Mac Studio</option>
            <option value="spark">DGX Spark</option>
          </select>
        </label>
        <div className={css.inputs}>
          {activeKeys.map((k) => (
            <label key={k}>
              {fields[k]} (mm)
              <input
                type="number"
                min={bounds[k][0]}
                max={bounds[k][1]}
                step="1"
                value={values[k]}
                onChange={(e) => setValues({ ...values, [k]: e.target.value })}
              />
            </label>
          ))}
        </div>
        <p>
          Measure the clear surface between obstructions. Include space for
          connectors in your rear allowance.
        </p>
        {plan && (
          <>
            <button type="button" onClick={save}>
              Download plan
            </button>{" "}
            <a
              href={`?configuration=${config}&${new URLSearchParams(Object.fromEntries(activeKeys.map((k) => [k, values[k]])))}`}
            >
              Permalink
            </a>
          </>
        )}
      </section>
      <section className={css.card} aria-label="Placement result">
        <div aria-live="polite">
          {plan ? (
            <>
              <p className="eyebrow">Chassis footprint</p>
              <h2>
                {plan.fits
                  ? "Fits the measured space"
                  : "Exceeds the measured space"}
              </h2>
              <p>
                <b>
                  {plan.requiredWidthMm} × {plan.requiredDepthMm} mm required.
                </b>{" "}
                {Math.abs(plan.widthMarginMm)} mm{" "}
                {plan.widthMarginMm < 0 ? "over width" : "width to spare"} ·{" "}
                {Math.abs(plan.depthMarginMm)} mm{" "}
                {plan.depthMarginMm < 0 ? "over depth" : "depth to spare"}.
              </p>
            </>
          ) : (
            <p>Enter whole millimetres within the indicated field limits.</p>
          )}
        </div>
        {plan && (
          <>
            <svg
              className={css.plot}
              viewBox={`-8 -8 ${Math.max(plan.input.widthMm, plan.requiredWidthMm) + 16} ${Math.max(plan.input.depthMm, plan.requiredDepthMm) + 16}`}
              role="img"
              aria-label="Top view of the chassis footprints and available desk surface"
            >
              <rect
                width={plan.input.widthMm}
                height={plan.input.depthMm}
                fill="#232f31"
                stroke="#b2c4bf"
                strokeWidth="1.5"
              />
              {plan.equipment.map((e, i) => (
                <g key={e.slug}>
                  <title>{e.name}</title>
                  <rect
                    x={i ? plan.equipment[0].widthMm + plan.input.gapMm : 0}
                    y={plan.input.rearMm}
                    width={e.widthMm}
                    height={e.depthMm}
                    rx="6"
                    fill={e.slug.startsWith("apple") ? "#bccbd6" : "#d7aa6e"}
                  />
                  <text
                    x={
                      (i ? plan.equipment[0].widthMm + plan.input.gapMm : 0) +
                      e.widthMm / 2
                    }
                    y={plan.input.rearMm + e.depthMm / 2}
                    textAnchor="middle"
                    fontSize="14"
                    fill="#152020"
                  >
                    {e.name}
                  </text>
                </g>
              ))}
            </svg>
            <ul className={css.items}>
              {plan.equipment.map((e) => (
                <li key={e.slug}>
                  <strong>{e.name}</strong>
                  <span>
                    {e.widthMm} × {e.depthMm} × {e.heightMm} mm
                  </span>
                  <div>
                    <a href={e.source}>Specifications</a>
                    {" · "}
                    <Link href={`/shop/${e.slug}`}>Buying notes</Link>
                    {" · "}
                    <button
                      onClick={() => setScene(scene === e.slug ? "" : e.slug)}
                      aria-expanded={scene === e.slug}
                    >
                      3D / AR
                    </button>
                  </div>
                  {scene === e.slug && <Scene slug={e.slug} name={e.name} />}
                </li>
              ))}
            </ul>
            <p>
              {plan.limitation} The 3D shapes show the external dimensions. AR
              placement requires a supported device.
            </p>
          </>
        )}
      </section>
    </div>
  );
}

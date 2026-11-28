"use client";
import { createElement, useEffect, useState } from "react";
export function Scene({ slug, name }: { slug: string; name: string }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let active = true;
    import("@google/model-viewer")
      .then(() => {
        if (active) setState("ready");
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => {
      active = false;
    };
  }, []);
  if (state !== "ready")
    return (
      <p role="status">
        {state === "loading"
          ? "Opening the 3D envelope…"
          : "3D is unavailable. The footprint and measurements remain below."}
      </p>
    );
  return createElement("model-viewer", {
    src: `/studio/models/${slug}.glb`,
    alt: `Dimensioned chassis envelope of ${name}`,
    "camera-controls": true,
    ar: true,
    "ar-modes": "webxr scene-viewer",
    "ar-scale": "fixed",
    "touch-action": "pan-y",
    "shadow-intensity": "1",
    "environment-image": "neutral",
    style: { width: "100%", height: 320 },
  });
}

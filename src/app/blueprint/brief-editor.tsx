"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import styles from "./blueprint.module.css";

const fields = [
  { id: "workload", label: "Session and bottleneck", hint: "Name the application or model, a typical project and where it slows down.", required: true, limit: 400 },
  { id: "equipment", label: "Equipment to keep", hint: "Include the computer, memory, storage or peripherals that need to stay.", required: false, limit: 220 },
  { id: "market", label: "Buying country", hint: "Used to check regional availability.", required: true, limit: 64 },
  { id: "budget", label: "Budget and currency", hint: "Include the full-system ceiling, or enter “undecided”.", required: true, limit: 70 },
  { id: "deadline", label: "Timing", hint: "A deadline or buying window, when known.", required: false, limit: 64 },
] as const;

type Draft = Record<(typeof fields)[number]["id"], string>;
const empty: Draft = { workload: "", equipment: "", market: "", budget: "", deadline: "" };
const storageKey = "starlight.technology:blueprint-brief:v1";
const recipient = "hello@frankx.ai";
const email = `mailto:${recipient}?subject=Starlight%20Creator%20System%20Blueprint`;

const subscribe = () => () => {};
const afterHydration = () => true;
const beforeHydration = () => false;

function readDraft(): { draft: Draft; saved: boolean } {
  const draft = { ...empty };
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    const data = raw ? JSON.parse(raw) : null;
    if (data && typeof data === "object") {
      for (const field of fields) {
        if (typeof data[field.id] === "string") draft[field.id] = data[field.id].slice(0, field.limit);
      }
    }
    return { draft, saved: true };
  } catch { return { draft, saved: false }; }
}

export function BriefEditor() {
  const hydrated = useSyncExternalStore(subscribe, afterHydration, beforeHydration);
  return hydrated ? <InteractiveBrief /> : <div className={styles.editor}><p>Request a review by emailing your session, equipment, country, budget and timing to <a href={email}>{recipient}</a>.</p></div>;
}

function InteractiveBrief() {
  const [initial] = useState(readDraft);
  const [draft, setDraft] = useState(initial.draft);
  const [preview, setPreview] = useState(false);
  const [saved, setSaved] = useState(initial.saved);
  const firstField = useRef<HTMLTextAreaElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);

  function edit(id: keyof Draft, value: string) {
    const next = { ...draft, [id]: value };
    setDraft(next);
    try { window.sessionStorage.setItem(storageKey, JSON.stringify(next)); setSaved(true); }
    catch { setSaved(false); }
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    for (const field of fields) {
      if (field.required && !draft[field.id].trim()) {
        const control = event.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#brief-${field.id}`);
        control?.setCustomValidity("Enter a value to include in your brief.");
        control?.reportValidity();
        return;
      }
    }
    setPreview(true);
    requestAnimationFrame(() => summary.current?.focus());
  }

  const text = ["Creator System Blueprint", ...fields.map(({ id, label }) => `${label}\n${draft[id].trim() || "To discuss"}`)].join("\n\n");
  function download() {
    const url = URL.createObjectURL(new Blob([text + "\n"], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "creator-system-brief.txt"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className={styles.editor}>
    {preview ? <>
      <h3 ref={summary} tabIndex={-1}>Your project brief</h3>
      <dl className={styles.receipt}>{fields.map(({ id, label }) => <div key={id}><dt>{label}</dt><dd>{draft[id].trim() || "To discuss"}</dd></div>)}</dl>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={download}>Download brief (.txt)</button>
        <a href={`${email}&body=${encodeURIComponent(text)}`}>Open email draft</a>
        <button type="button" className={styles.quiet} onClick={() => { setPreview(false); requestAnimationFrame(() => firstField.current?.focus()); }}>Edit brief</button>
      </div>
      <p className={styles.help}>The email draft is addressed to {recipient}. You decide when to send. You can also attach the downloaded file in your own email app.</p>
    </> : <form onSubmit={prepare} aria-label="Workstation project brief">
      <div className={styles.fields}>{fields.map((field) => {
        const control = {
          id: `brief-${field.id}`, value: draft[field.id], maxLength: field.limit, required: field.required,
          "aria-describedby": `hint-${field.id}`,
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            event.target.setCustomValidity(""); edit(field.id, event.target.value);
          },
        };
        return <div key={field.id} className={field.id === "workload" || field.id === "equipment" ? styles.wide : undefined}>
          <label htmlFor={control.id}>{field.label}{!field.required && <span> · optional</span>}</label>
          <small id={`hint-${field.id}`}>{field.hint}</small>
          {field.id === "workload" ? <textarea {...control} ref={firstField} rows={3} /> : <input {...control} type="text" />}
        </div>;
      })}</div>
      <button className={styles.primary} type="submit">Preview my brief <span aria-hidden="true">→</span></button>
    </form>}
    {!saved && <p role="status" className={styles.help}>Tab storage is unavailable. Download the brief before leaving this page.</p>}
  </div>;
}

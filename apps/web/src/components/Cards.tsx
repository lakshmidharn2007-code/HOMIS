import type { ReactNode } from "react";

export function StatCard(props: { label: string; value: string; tone?: "default" | "alert"; helper?: string }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
      <p className="text-sm text-slate-500">{props.label}</p>
      <p className={`mt-2 text-3xl font-semibold ${props.tone === "alert" ? "text-accent" : "text-ink"}`}>{props.value}</p>
      {props.helper ? <p className="mt-2 text-sm text-slate-500">{props.helper}</p> : null}
    </div>
  );
}

export function SectionCard(props: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-ink">{props.title}</h2>
        {props.subtitle ? <p className="mt-1 text-sm text-slate-500">{props.subtitle}</p> : null}
      </div>
      {props.children}
    </section>
  );
}


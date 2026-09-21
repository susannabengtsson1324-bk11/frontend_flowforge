import React from "react";
import { fmtPct, fmtCurrency } from "../lib/finance.js";

export default function HeroHeader({ scenario, npvValue, ear, compounding }) {
  return (
    <header className="relative border-b border-border overflow-hidden">
      <div className="absolute inset-0 stripe-mesh opacity-80 pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-10 w-72 h-72 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />

      <div className="relative px-4 sm:px-6 py-6 sm:py-10">
        <div className="flex items-center gap-2 text-mono text-[11px] text-muted-foreground uppercase tracking-[0.2em] mb-3">
          <span className="w-2 h-2 rounded-full bg-primary shadow-glow-purple" />
          <span>TVCE // {compounding === "continuous" ? "CONTINUOUS" : "DISCRETE"} MODE</span>
        </div>
        <h1 className="font-display font-bold leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
          TIME VALUE
          <br />
          <span className="gradient-text">CAPITAL ENGINE</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground max-w-xl">
          {scenario.subtitle} — {scenario.description}
        </p>

        <div className="mt-6 flex flex-wrap items-end gap-4 sm:gap-6">
          <div className="rounded-xl border border-border glass px-5 py-4 shadow-soft">
            <div className="text-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Net Present Value</div>
            <div className={`font-mono-data font-semibold ${npvValue >= 0 ? "text-success" : "text-destructive"}`} style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>
              {fmtCurrency(npvValue, 0)}
            </div>
          </div>
          <div className="rounded-xl border border-border glass px-5 py-4 shadow-soft">
            <div className="text-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Effective Annual Rate</div>
            <div className="font-mono-data font-semibold text-secondary" style={{ fontSize: "clamp(1.25rem, 2vw, 1.75rem)" }}>
              {fmtPct(ear, 4)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
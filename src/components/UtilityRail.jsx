import { Download, FileJson } from "lucide-react";
import { fmtPct } from "../lib/finance.js";

export default function UtilityRail({
  scenarios = [],
  activeKey,
  onSelect,
  ticker = [],
  onExportExcel,
  onExportJSON,
  compounding = "discrete",
  setCompounding,
}) {
  return (
    <nav
      aria-label="Scenario utilities"
      className="sticky top-0 z-40 border-b border-border glass"
    >
      <div className="flex h-12 items-center gap-3 px-3 text-mono text-[11px] sm:px-4">
        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow-purple"
            aria-hidden="true"
          />
          <span className="hidden uppercase tracking-wider text-muted-foreground sm:inline">
            Scenario
          </span>
        </div>

        <div className="scrollbar-thin flex items-center gap-1.5 overflow-x-auto">
          {scenarios.map((scenario) => (
            <button
              key={scenario.key}
              type="button"
              aria-pressed={activeKey === scenario.key}
              onClick={() => onSelect?.(scenario.key)}
              className={`whitespace-nowrap rounded-full border px-3 py-1 transition-colors ${
                activeKey === scenario.key
                  ? "border-primary/40 bg-primary/15 text-primary shadow-glow-purple"
                  : "border-transparent text-muted-foreground hover:bg-surface-raised hover:text-foreground"
              }`}
            >
              {scenario.name}
            </button>
          ))}
        </div>

        <div className="ml-2 hidden items-center gap-3 border-l border-border pl-3 md:flex">
          {ticker.map((item, index) => (
            <span key={`${item.label}-${index}`} className="flex items-center gap-1">
              <span className="text-muted-foreground">{item.label}</span>
              <span
                className={
                  item.kind === "ear" ? "text-secondary" : "text-foreground"
                }
              >
                {fmtPct(item.value, 3)}
              </span>
            </span>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          {setCompounding && (
            <div className="hidden items-center rounded-lg border border-border bg-surface-raised p-0.5 sm:flex">
              {["discrete", "continuous"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={compounding === mode}
                  onClick={() => setCompounding(mode)}
                  className={`rounded-md px-2.5 py-1 text-[10px] transition-colors ${
                    compounding === mode
                      ? mode === "discrete"
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary/20 text-secondary"
                      : "text-muted-foreground"
                  }`}
                >
                  {mode.toUpperCase()}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onExportJSON}
            disabled={!onExportJSON}
            title="Export JSON payload"
            className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-muted-foreground transition-colors hover:border-secondary/40 hover:text-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportExcel}
            disabled={!onExportExcel}
            title="Export Excel (CSV)"
            className="flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/15 px-2.5 py-1 text-primary transition-colors hover:bg-primary/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">EXCEL</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
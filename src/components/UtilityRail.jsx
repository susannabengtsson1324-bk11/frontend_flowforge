import { Download, FileJson } from "lucide-react";
import { fmtPct } from "../lib/finance.js";

export default function UtilityRail({
  branding,
  menu,
  scenarios = [],
  activeKey,
  onSelect,
  ticker = [],
  onExportExcel,
  onExportJSON,
}) {
  return (
    <nav
      aria-label="Scenario utilities"
      className="utility-rail sticky top-0 z-40 w-full overflow-x-hidden border-b border-border bg-black"
    >
      <div className="utility-rail__row flex w-full min-w-0 flex-wrap items-center gap-2 px-2 py-2 text-mono text-[11px] sm:flex-nowrap sm:gap-3 sm:px-3">
        <div className="order-1 flex min-w-0 flex-1 items-center sm:flex-none">
          {branding}
        </div>

        <div className="order-2 ml-auto flex shrink-0 items-center gap-1.5 sm:order-4 sm:ml-0">
          <button
            type="button"
            onClick={onExportJSON}
            disabled={!onExportJSON}
            aria-label="Export JSON payload"
            title="Export JSON payload"
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border px-2 text-muted-foreground transition-colors hover:border-secondary/40 hover:text-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileJson className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportExcel}
            disabled={!onExportExcel}
            aria-label="Export Excel (CSV)"
            title="Export Excel (CSV)"
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-primary/40 bg-primary/15 px-2 text-primary transition-colors hover:bg-primary/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">EXCEL</span>
          </button>

          {menu}
        </div>

        <div className="order-3 flex w-full min-w-0 items-center gap-2 rounded-lg border-[0.5px] border-white/20 bg-gradient-to-r from-muted/20 via-muted/10 to-muted/20 px-2 sm:order-2 sm:w-auto sm:shrink-0">
          <span
            className="shrink-0 whitespace-nowrap text-secondary"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Scenario
          </span>

          <div
            role="group"
            aria-label="Available scenarios"
            className="utility-rail__scenarios flex h-11 min-w-0 flex-1 items-center gap-1 overflow-x-auto overflow-y-hidden px-1 sm:w-40 sm:flex-none"
          >
            {scenarios.map((scenario) => (
              <button
                key={scenario.key}
                type="button"
                aria-pressed={activeKey === scenario.key}
                onClick={() => onSelect?.(scenario.key)}
                className={`utility-rail__scenario h-11 w-[9.5rem] shrink-0 truncate rounded border px-2 text-left text-[10px] font-medium transition-colors ${
                  activeKey === scenario.key
                    ? "utility-rail__scenario--active"
                    : ""
                }`}
              >
                {scenario.name}
              </button>
            ))}
          </div>
        </div>

        <div className="order-4 hidden min-w-0 items-center gap-3 border-l border-border pl-3 lg:ml-auto lg:flex">
          {ticker.map((item, index) => (
            <span
              key={`${item.label}-${index}`}
              className="flex shrink-0 items-center gap-1 whitespace-nowrap"
            >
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
      </div>
    </nav>
  );
}

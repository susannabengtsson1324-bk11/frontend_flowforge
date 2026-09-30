import { useState } from "react";
import { Download, Sliders } from "lucide-react";
import { fmtCurrency, fmtPct } from "../lib/finance.js";

const toFiniteNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

function earFromAPR(apr, periodsPerYear) {
  const periods = Math.max(1, Math.floor(toFiniteNumber(periodsPerYear, 1)));
  const rate = toFiniteNumber(apr);
  return (1 + rate / periods) ** periods - 1;
}

function aprFromEAR(ear, periodsPerYear) {
  const periods = Math.max(1, Math.floor(toFiniteNumber(periodsPerYear, 1)));
  const rate = Math.max(toFiniteNumber(ear), -1);
  return periods * ((1 + rate) ** (1 / periods) - 1);
}

function afterTaxRate(rate, taxRate) {
  return toFiniteNumber(rate) * (1 - toFiniteNumber(taxRate));
}

function calculateNpv(rate, cashflows) {
  const discountRate = toFiniteNumber(rate);

  if (discountRate <= -1) return NaN;

  return cashflows.reduce(
    (total, cashflow, index) =>
      total + toFiniteNumber(cashflow?.amount) / (1 + discountRate) ** index,
    0,
  );
}

function SummaryCard({ label, value, accent = "text-foreground" }) {
  return (
    <div className="rounded-xl border border-border glass px-4 py-3 shadow-soft">
      <div className="text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className={`mt-1 font-mono-data text-lg ${accent}`}>{value}</div>
    </div>
  );
}

export default function MobileBottomBar({
  params = {},
  cashflows = [],
  marketRates = {},
  onExportExcel,
  onExportJSON,
  children,
}) {
  const [open, setOpen] = useState(false);

  const discountRate = toFiniteNumber(params.discountRate);
  const inflation = toFiniteNumber(params.inflation);
  const taxRate = toFiniteNumber(params.taxRate);
  const periodsPerYear = Math.max(
    1,
    Math.floor(toFiniteNumber(marketRates.compoundingPerYear, 1)),
  );

  const ear = earFromAPR(marketRates.apr, periodsPerYear);
  const apr = aprFromEAR(discountRate, periodsPerYear);
  const afterTax = afterTaxRate(discountRate, taxRate);
  const npvValue = calculateNpv(discountRate, cashflows);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-background/95 p-4 pb-20 backdrop-blur lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-rate-conversions-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2
              id="mobile-rate-conversions-title"
              className="font-display text-lg font-semibold gradient-text"
            >
              Rate Conversions
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-border px-3 py-1 text-mono text-[11px] text-muted-foreground"
            >
              Close
            </button>
          </div>

          {children}

          <div className="mt-4 space-y-2">
            <SummaryCard
              label="NPV Summary"
              value={fmtCurrency(npvValue, 0)}
              accent="text-success"
            />
            <SummaryCard
              label="EAR vs APR"
              value={`${fmtPct(ear, 3)} / ${fmtPct(apr, 3)}`}
              accent="text-secondary"
            />
            <SummaryCard
              label="After-Tax Yield"
              value={fmtPct(afterTax, 3)}
              accent="text-destructive"
            />
            <SummaryCard
              label="Real Rate (r − inflation)"
              value={fmtPct(discountRate - inflation, 3)}
            />
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile actions"
        className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-stretch border-t border-border glass pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-rate-conversions-title"
          onClick={() => setOpen((current) => !current)}
          className="flex flex-1 items-center justify-center gap-2 border-r border-border text-mono text-[11px] text-muted-foreground"
        >
          <Sliders className="h-4 w-4" aria-hidden="true" />
          Parameters
        </button>

        <button
          type="button"
          onClick={onExportExcel}
          disabled={!onExportExcel}
          className="flex flex-1 items-center justify-center gap-2 border-r border-border text-mono text-[11px] text-primary disabled:opacity-50"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Excel
        </button>

        <button
          type="button"
          onClick={onExportJSON}
          disabled={!onExportJSON}
          className="flex-1 text-mono text-[11px] text-secondary disabled:opacity-50"
        >
          JSON
        </button>
      </nav>
    </>
  );
}
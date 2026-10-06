import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { fmtCurrency, fmtPct } from "../lib/finance.js";

function calculateNpv(rate, cashflows) {
  if (rate <= -1) return NaN;

  return cashflows.reduce((total, cashflow, index) => {
    const time = Number.isFinite(Number(cashflow.t))
      ? Math.max(0, Number(cashflow.t))
      : index;
    const amount = Number(cashflow.amount) || 0;

    return total + amount / (1 + rate) ** time;
  }, 0);
}

function calculateIrr(cashflows) {
  const flows = cashflows.map((cashflow, index) => ({
    t: Number.isFinite(Number(cashflow.t))
      ? Math.max(0, Number(cashflow.t))
      : index,
    amount: Number(cashflow.amount) || 0,
  }));

  if (
    !flows.some((flow) => flow.amount > 0) ||
    !flows.some((flow) => flow.amount < 0)
  ) {
    return NaN;
  }

  // Find a bracket where NPV changes sign, then bisect to estimate IRR.
  let low = -0.999;
  let lowValue = calculateNpv(low, flows);

  for (let step = 1; step <= 1000; step += 1) {
    const high = Math.expm1(-7 + (step / 1000) * 21);
    const highValue = calculateNpv(high, flows);

    if (
      Number.isFinite(lowValue) &&
      Number.isFinite(highValue) &&
      Math.sign(lowValue) !== Math.sign(highValue)
    ) {
      let left = low;
      let right = high;
      let leftValue = lowValue;

      for (let iteration = 0; iteration < 100; iteration += 1) {
        const middle = (left + right) / 2;
        const middleValue = calculateNpv(middle, flows);

        if (Math.abs(middleValue) < 1e-8) return middle;

        if (Math.sign(middleValue) === Math.sign(leftValue)) {
          left = middle;
          leftValue = middleValue;
        } else {
          right = middle;
        }
      }

      return (left + right) / 2;
    }

    low = high;
    lowValue = highValue;
  }

  return NaN;
}

function annuityPresentValue(rate, periods, payment) {
  if (periods <= 0 || rate <= -1) return NaN;
  if (rate === 0) return payment * periods;

  return (payment * (1 - (1 + rate) ** -periods)) / rate;
}

function growingAnnuityPresentValue(rate, growth, periods, payment) {
  if (periods <= 0 || rate <= -1 || growth <= -1) return NaN;

  if (rate === growth) {
    return (payment * periods) / (1 + rate);
  }

  return (
    (payment * (1 - ((1 + growth) / (1 + rate)) ** periods)) / (rate - growth)
  );
}

function perpetuityPresentValue(rate, payment) {
  return rate > 0 ? payment / rate : NaN;
}

function growingPerpetuityPresentValue(rate, growth, payment) {
  return rate > growth ? payment / (rate - growth) : NaN;
}

function Row({ label, value, formula, positive = true }) {
  const [open, setOpen] = useState(false);
  const detailsId = `valuation-${label.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <div className="vm__row">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((current) => !current)}
        className={`vm__button ${open ? "vm__button--open" : ""}`}
      >
        <ChevronRight
          aria-hidden="true"
          className={`vm__chevron ${open ? "vm__chevron--open" : ""}`}
        />
        <span className="vm__label">{label}</span>
        <span
          className={`vm__value ${
            positive ? "vm__value--in" : "vm__value--out"
          }`}
        >
          {value}
        </span>
      </button>

      {open && formula && (
        <p id={detailsId} className="vm__details">
          {formula}
        </p>
      )}
    </div>
  );
}

export default function ValuationMatrix({
  cashflows = [],
  params = {},
  annuity = {},
}) {
  const rate = Number(params.discountRate) || 0;
  const growth = Number(annuity.growth) || 0;
  const payment = Number(annuity.pmt) || 0;
  const periods = Math.max(0, Number(annuity.n) || 0);

  const npvValue = calculateNpv(rate, cashflows);
  const irrValue = calculateIrr(cashflows);
  const annuityValue = annuityPresentValue(rate, periods, payment);
  const growingAnnuityValue = growingAnnuityPresentValue(
    rate,
    growth,
    periods,
    payment,
  );
  const perpetuityValue = perpetuityPresentValue(rate, payment);
  const growingPerpetuityValue = growingPerpetuityPresentValue(
    rate,
    growth,
    payment,
  );

  return (
    <section className="vm">
      <header className="vm__header">
        <span className="vm__pipe" />
        <h2 className="vm__title">Valuation Matrix</h2>
      </header>

      <div className="vm__body">
        <Row
          label="NPV"
          value={fmtCurrency(npvValue, 0)}
          positive={npvValue >= 0}
          formula={`Σ CFₜ / (1+r)ᵗ → r=${fmtPct(rate, 3)}, cash-flow periods=${cashflows.length}`}
        />
        <Row
          label="IRR"
          value={fmtPct(irrValue, 3)}
          positive={irrValue >= rate}
          formula="Estimated rate where NPV equals zero; uses each cash flow's t value."
        />
        <Row
          label="Annuity PV"
          value={fmtCurrency(annuityValue, 0)}
          positive={annuityValue >= 0}
          formula={`PMT × [1 − (1+r)⁻ⁿ] / r → PMT=${fmtCurrency(payment, 0)}, n=${periods}, r=${fmtPct(rate, 3)}`}
        />
        <Row
          label="Growing Annuity"
          value={fmtCurrency(growingAnnuityValue, 0)}
          positive={growingAnnuityValue >= 0}
          formula={`PMT × [1 − ((1+g)/(1+r))ⁿ] / (r−g) → g=${fmtPct(growth, 3)}`}
        />
        <Row
          label="Perpetuity"
          value={fmtCurrency(perpetuityValue, 0)}
          positive={perpetuityValue >= 0}
          formula={`PMT / r → ${fmtCurrency(payment, 0)} / ${fmtPct(rate, 3)}`}
        />
        <Row
          label="Growing Perpetuity"
          value={fmtCurrency(growingPerpetuityValue, 0)}
          positive={growingPerpetuityValue >= 0}
          formula={`PMT / (r − g) → requires r > g; g=${fmtPct(growth, 3)}`}
        />
      </div>
    </section>
  );
}

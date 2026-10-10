const toFiniteNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const normalizeFrequency = (frequency) =>
  Math.max(1, Math.round(toFiniteNumber(frequency, 12)));

export function presentValue(amount, rate, years) {
  return (
    toFiniteNumber(amount) / (1 + toFiniteNumber(rate)) ** toFiniteNumber(years)
  );
}

export function futureValue(amount, rate, years) {
  return (
    toFiniteNumber(amount) * (1 + toFiniteNumber(rate)) ** toFiniteNumber(years)
  );
}

export function earFromAPR(apr, periods) {
  const rate = toFiniteNumber(apr);
  const n = toFiniteNumber(periods);

  if (n <= 0) return NaN;

  return (1 + rate / n) ** n - 1;
}

export function aprFromEAR(ear, periods) {
  const rate = toFiniteNumber(ear);
  const n = toFiniteNumber(periods);

  if (rate <= -1 || n <= 0) return NaN;

  return n * ((1 + rate) ** (1 / n) - 1);
}

export function afterTaxRate(rate, taxRate) {
  return toFiniteNumber(rate) * (1 - toFiniteNumber(taxRate));
}

// A cash flow without a usable t falls back to its row position.
const cashflowTime = (cashflow, index) =>
  Number.isFinite(Number(cashflow.t)) ? Math.max(0, Number(cashflow.t)) : index;

export function calculateNpv(rate, cashflows) {
  const discountRate = toFiniteNumber(rate);

  if (discountRate <= -1) return NaN;

  return cashflows.reduce((total, cashflow, index) => {
    const time = cashflowTime(cashflow, index);
    const amount = toFiniteNumber(cashflow.amount);

    return total + amount / (1 + discountRate) ** time;
  }, 0);
}

export function calculateIrr(cashflows) {
  const flows = cashflows.map((cashflow, index) => ({
    t: cashflowTime(cashflow, index),
    amount: toFiniteNumber(cashflow.amount),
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

export function annuityPresentValue(rate, periods, payment) {
  const r = toFiniteNumber(rate);
  const n = toFiniteNumber(periods);
  const pmt = toFiniteNumber(payment);

  if (n <= 0 || r <= -1) return NaN;
  if (r === 0) return pmt * n;

  return (pmt * (1 - (1 + r) ** -n)) / r;
}

export function growingAnnuityPresentValue(rate, growth, periods, payment) {
  const r = toFiniteNumber(rate);
  const g = toFiniteNumber(growth);
  const n = toFiniteNumber(periods);
  const pmt = toFiniteNumber(payment);

  if (n <= 0 || r <= -1 || g <= -1) return NaN;

  if (r === g) {
    return (pmt * n) / (1 + r);
  }

  return (pmt * (1 - ((1 + g) / (1 + r)) ** n)) / (r - g);
}

export function perpetuityPresentValue(rate, payment) {
  const r = toFiniteNumber(rate);

  return r > 0 ? toFiniteNumber(payment) / r : NaN;
}

export function growingPerpetuityPresentValue(rate, growth, payment) {
  const r = toFiniteNumber(rate);
  const g = toFiniteNumber(growth);

  return r > g ? toFiniteNumber(payment) / (r - g) : NaN;
}

export function withdrawalOpportunityCost(amount, rate, years) {
  const initialAmount = toFiniteNumber(amount);
  const fvLeft = futureValue(initialAmount, rate, years);

  return {
    fvLeft,
    lostFV: fvLeft - initialAmount,
  };
}

export function sinkingFundPMT(target, periodRate, periods) {
  const safeTarget = toFiniteNumber(target);
  const safeRate = toFiniteNumber(periodRate);
  const safePeriods = Math.floor(toFiniteNumber(periods));

  if (safePeriods <= 0) return 0;
  if (safeRate === 0) return safeTarget / safePeriods;

  return (safeTarget * safeRate) / ((1 + safeRate) ** safePeriods - 1);
}

export function fmtCurrency(value, decimals = 0) {
  const safeValue = Number(value);

  if (!Number.isFinite(safeValue)) return "—";

  const fractionDigits = Math.max(
    0,
    Math.min(20, Math.floor(toFiniteNumber(decimals))),
  );

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: fractionDigits,
  }).format(safeValue);
}

export function fmtPct(value, decimals = 2) {
  const safeValue = Number(value);

  if (!Number.isFinite(safeValue)) return "—";

  const fractionDigits = Math.max(
    0,
    Math.min(20, Math.floor(toFiniteNumber(decimals, 2))),
  );

  return `${(safeValue * 100).toFixed(fractionDigits)}%`;
}

export function goldValue(amount, currencyPerOunce) {
  const safeAmount = toFiniteNumber(amount);
  const safePrice = toFiniteNumber(currencyPerOunce);
  const ounces = safePrice > 0 ? safeAmount / safePrice : 0;

  return {
    ounces,
    grams: ounces * 31.1034768,
  };
}

export function fmtNum(value, decimals = 2) {
  const safeValue = Number(value);

  if (!Number.isFinite(safeValue)) return "—";

  const fractionDigits = Math.max(
    0,
    Math.min(20, Math.floor(toFiniteNumber(decimals, 2))),
  );

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: fractionDigits,
  }).format(safeValue);
}

export function loanSchedule(principal, annualRate, years, frequency = 12) {
  const safePrincipal = Math.max(toFiniteNumber(principal), 0);
  const safeRate = Math.max(toFiniteNumber(annualRate), 0);
  const safeYears = Math.max(toFiniteNumber(years), 0);
  const safeFrequency = normalizeFrequency(frequency);
  const periods = Math.round(safeYears * safeFrequency);
  const periodRate = safeRate / safeFrequency;

  if (periods === 0) {
    return {
      rows: [],
      pmt: 0,
      totals: { principal: 0, interest: 0, payment: 0 },
    };
  }

  const payment =
    periodRate === 0
      ? safePrincipal / periods
      : (safePrincipal * periodRate) / (1 - (1 + periodRate) ** -periods);

  let balance = safePrincipal;
  const rows = [];

  for (let period = 1; period <= periods; period += 1) {
    const interest = balance * periodRate;
    const principalPaid =
      period === periods ? balance : Math.min(payment - interest, balance);
    const actualPayment = principalPaid + interest;

    balance = Math.max(balance - principalPaid, 0);

    rows.push({
      period,
      payment: actualPayment,
      principal: principalPaid,
      interest,
      balance,
    });
  }

  const totals = rows.reduce(
    (total, row) => ({
      principal: total.principal + row.principal,
      interest: total.interest + row.interest,
      payment: total.payment + row.payment,
    }),
    { principal: 0, interest: 0, payment: 0 },
  );

  return { rows, pmt: payment, totals };
}

export function annualPayment(principal, annualRate, years, frequency = 12) {
  const safeFrequency = normalizeFrequency(frequency);
  const { pmt } = loanSchedule(principal, annualRate, years, safeFrequency);

  return pmt * safeFrequency;
}

export function comfortBands(annualPaymentAmount, annualIncome) {
  const income = toFiniteNumber(annualIncome);
  const payment = toFiniteNumber(annualPaymentAmount);
  const ratio = income > 0 ? payment / income : Infinity;

  if (ratio <= 0.28) {
    return { ratio, band: "Comfortable", color: "success" };
  }

  if (ratio <= 0.36) {
    return { ratio, band: "Stretched", color: "warning" };
  }

  return { ratio, band: "Overextended", color: "destructive" };
}

// UI heuristic only; this is not a standardized financial risk measure.
export function riskIndex(annualRate, years, paymentIncomeRatio) {
  const clamp01 = (value) => Math.max(0, Math.min(value, 1));
  const rateScore = clamp01(toFiniteNumber(annualRate) / 0.15);
  const termScore = clamp01(toFiniteNumber(years) / 30);
  const ratio = Number(paymentIncomeRatio);
  const burdenScore = Number.isFinite(ratio) ? clamp01(ratio / 0.5) : 1;

  return rateScore * 0.3 + termScore * 0.2 + burdenScore * 0.5;
}

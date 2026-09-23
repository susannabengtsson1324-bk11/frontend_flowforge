export function presentValue(amount, rate, years) {
    return amount / (1 + rate) ** years;
}

export function withdrawalOpportunityCost(amount, rate, years) {
    const fvLeft = futureValue(amount, rate, years);

    return {
        fvLeft,
        lostFV: fvLeft - amount,
    };
}

export function futureValue(amount, rate, years) {
    return amount * (1 + rate) ** years;
}

export function sinkingFundPMT(target, periodRate, periods) {
    if (periods <= 0) return 0;
    if (periodRate === 0) return target / periods;

    return (target * periodRate) / ((1 + periodRate) ** periods - 1);
}

export function fmtCurrency(value, decimals = 0) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: decimals,
    }).format(value);
}

export function fmtPct(value, decimals = 2) {
    return `${(value * 100).toFixed(decimals)}%`;
}

export function goldValue(amount, currencyPerOunce) {
  const ounces = currencyPerOunce > 0 ? amount / currencyPerOunce : 0;

  return {
    ounces,
    grams: ounces * 31.1034768,
  };
}

export function fmtNum(value, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

export function loanSchedule(
  principal,
  annualRate,
  years,
  frequency = 12,
) {
  const safePrincipal = Math.max(Number(principal) || 0, 0);
  const safeRate = Math.max(Number(annualRate) || 0, 0);
  const safeYears = Math.max(Number(years) || 0, 0);
  const safeFrequency = Math.max(Number(frequency) || 1, 1);

  const periods = Math.round(safeYears * safeFrequency);
  const periodRate = safeRate / safeFrequency;

  if (periods === 0) {
    return { rows: [], totals: { principal: 0, interest: 0, payment: 0 } };
  }

  const payment =
    periodRate === 0
      ? safePrincipal / periods
      : (safePrincipal * periodRate) /
        (1 - (1 + periodRate) ** -periods);

  let balance = safePrincipal;
  const rows = [];

  for (let period = 1; period <= periods; period += 1) {
    const interest = balance * periodRate;
    const principalPaid =
      period === periods
        ? balance
        : Math.min(payment - interest, balance);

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

  return { rows, totals };
}
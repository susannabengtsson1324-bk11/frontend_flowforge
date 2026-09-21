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
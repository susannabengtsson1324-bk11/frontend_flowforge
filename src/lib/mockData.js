// Mock data module — simulates database/API payload reaching the frontend.

export const SCENARIOS = {
  m_and_a: {
    id: "m_and_a",
    key: "m_and_a",
    name: "Corporate M&A",
    subtitle: "Acquisition target valuation",
    description:
      "Value a target firm via discounted cash flow. Initial outlay at t0, growing free cash flows through the forecast horizon, terminal value as a growing perpetuity.",
    params: {
      discountRate: 0.1,
      taxRate: 0.25,
      inflation: 0.025,
      riskPremium: 0.04,
      frequency: 1,
      compounding: "discrete",
    },
    cashflows: [
      { t: 0, amount: -500000, label: "Acquisition outlay" },
      { t: 1, amount: 120000, label: "FCF Y1" },
      { t: 2, amount: 138000, label: "FCF Y2" },
      { t: 3, amount: 159000, label: "FCF Y3" },
      { t: 4, amount: 183000, label: "FCF Y4" },
      { t: 5, amount: 210000, label: "FCF Y5 + terminal" },
    ],
    annuity: { pmt: 50000, n: 10, growth: 0 },
    marketRates: { apr: 0.095, compoundingPerYear: 12 },
  },
  annuity: {
    id: "annuity",
    key: "annuity",
    name: "Personal Annuity",
    subtitle: "Retirement income stream",
    description:
      "A retiree funds a level monthly annuity. Compare present value, future value, and the after-tax yield against the opportunity cost of capital.",
    params: {
      discountRate: 0.06,
      taxRate: 0.2,
      inflation: 0.02,
      riskPremium: 0.015,
      frequency: 12,
      compounding: "discrete",
    },
    cashflows: [
      { t: 0, amount: -100000, label: "Initial deposit" },
      { t: 1, amount: 0, label: "—" },
      { t: 6, amount: 1200, label: "Monthly draw" },
      { t: 12, amount: 1200, label: "Monthly draw" },
      { t: 24, amount: 1200, label: "Monthly draw" },
      { t: 60, amount: 1200, label: "Monthly draw" },
      { t: 120, amount: 1200, label: "Monthly draw" },
      { t: 180, amount: 1200, label: "Monthly draw" },
    ],
    annuity: { pmt: 1200, n: 180, growth: 0 },
    marketRates: { apr: 0.058, compoundingPerYear: 12 },
  },
  continuous: {
    id: "continuous",
    key: "continuous",
    name: "Continuous Compounding",
    subtitle: "Opportunity cost of capital",
    description:
      "A treasury desk prices a zero-coupon strip under continuous compounding. Compare discrete vs continuous discounting and the effective annual rate.",
    params: {
      discountRate: 0.045,
      taxRate: 0,
      inflation: 0,
      riskPremium: 0,
      frequency: Infinity,
      compounding: "continuous",
    },
    cashflows: [
      { t: 0, amount: -10000, label: "Purchase" },
      { t: 0.5, amount: 0, label: "—" },
      { t: 1, amount: 0, label: "—" },
      { t: 2, amount: 0, label: "—" },
      { t: 5, amount: 12461, label: "Maturity" },
      { t: 10, amount: 0, label: "—" },
    ],
    annuity: { pmt: 0, n: 0, growth: 0 },
    marketRates: { apr: 0.045, compoundingPerYear: Infinity },
  },
};

export const SCENARIO_LIST = Object.values(SCENARIOS);

export function fetchScenario(key) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(SCENARIOS[key]), 280);
  });
}

export function fetchMarketTicker() {
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve([
          { label: "EAR", value: 0.0969, kind: "ear" },
          { label: "APR", value: 0.0924, kind: "apr" },
          { label: "Rf", value: 0.038, kind: "rfr" },
        ]),
      200,
    );
  });
}

export const GOLD_STANDARD = {
  asOf: "2026-09-20T14:19:00+02:00",
  unit: "troy oz",
  spotUSD: 2348.5,
  currencies: [
    { code: "USD", name: "US Dollar", perOz: 2348.5, flag: "🇺🇸" },
    { code: "EUR", name: "Euro", perOz: 2168.3, flag: "🇪🇺" },
    { code: "SEK", name: "Swedish Krona", perOz: 24850, flag: "🇸🇪" },
    { code: "GBP", name: "British Pound", perOz: 1842.1, flag: "🇬🇧" },
  ],
};

export const LOAN_SCENARIOS = [
  {
    id: "home",
    name: "Home",
    principal: 250000,
    annualRate: 0.045,
    years: 25,
    frequency: 12,
    annualIncome: 80000,
    purchase: "Home",
    use: "Primary residence",
    assetCategory: "Real estate",
    riskNote:
      "Illustrative scenario; actual affordability depends on expenses and loan terms.",
  },
  {
    id: "mortgage",
    name: "Residential Mortgage",
    purchase: "Apartment — Södermalm, Stockholm",
    use: "Primary residence",
    assetCategory: "Real Estate (appreciating)",
    principal: 2500000,
    annualRate: 0.045,
    years: 30,
    frequency: 12,
    annualIncome: 920000,
    riskNote:
      "Long duration, rate-sensitive; equity accrues slowly in early years.",
  },
  {
    id: "auto",
    name: "Auto Loan",
    purchase: "EV sedan",
    use: "Personal transport",
    assetCategory: "Vehicle (depreciating)",
    principal: 420000,
    annualRate: 0.069,
    years: 6,
    frequency: 12,
    annualIncome: 920000,
    riskNote:
      "Depreciating collateral; shorter term caps total exposure.",
  },
  {
    id: "student",
    name: "Education Loan",
    purchase: "MSc Finance, 2-yr program",
    use: "Human capital investment",
    assetCategory: "Intangible asset",
    principal: 380000,
    annualRate: 0.038,
    years: 12,
    frequency: 12,
    annualIncome: 620000,
    riskNote:
      "Low rate, deferred earning uplift; long payoff horizon.",
  },
];

export const VISIBLE_LOAN_SCENARIOS = LOAN_SCENARIOS.filter(
  (scenario) => scenario.name.trim().toLowerCase() !== "home",
);

export function fetchLoanScenario(id) {
  return new Promise((resolve) => {
    setTimeout(
      () => resolve(LOAN_SCENARIOS.find((loan) => loan.id === id)),
      260,
    );
  });
}

export function fetchGoldRates() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(GOLD_STANDARD), 220);
  });
}
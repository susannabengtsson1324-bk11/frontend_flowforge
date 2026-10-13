// Example loans for the Loan Spotlight tab. Amounts are illustrative; the
// currency symbol and number format follow the app settings.
// `name` is the English name; `names` has the name for each language.

export const LOAN_SCENARIOS = [
  {
    id: "mortgage",
    name: "Mortgage",
    names: { en: "Mortgage", sv: "Bolån" },
    principal: 2500000,
    annualRate: 0.045,
    years: 30,
    frequency: 12,
  },
  {
    id: "car",
    name: "Car loan",
    names: { en: "Car loan", sv: "Billån" },
    principal: 250000,
    annualRate: 0.059,
    years: 5,
    frequency: 12,
  },
  {
    id: "student",
    name: "Student loan",
    names: { en: "Student loan", sv: "Studielån" },
    principal: 180000,
    annualRate: 0.028,
    years: 15,
    frequency: 12,
  },
  {
    id: "business",
    name: "Business loan",
    names: { en: "Business loan", sv: "Företagslån" },
    principal: 1000000,
    annualRate: 0.072,
    years: 10,
    frequency: 12,
  },
];

// The name to show for a loan in the chosen language.
export function scenarioName(loan, language = "en") {
  return loan?.names?.[language] ?? loan?.names?.en ?? loan?.name ?? "";
}

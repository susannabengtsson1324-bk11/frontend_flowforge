// Static loan presets for the Loan Workbench. Amounts are illustrative
// figures; the currency symbol and number format come from the app's
// language and currency settings. Text is localised per language.

export const LOAN_PRESETS = [
  {
    id: "mortgage",
    principal: 500000,
    annualRate: 0.045,
    years: 30,
    frequency: 12,
    annualIncome: 140000,
    text: {
      en: {
        name: "Residential Mortgage",
        purchase: "City apartment",
        use: "Primary residence",
        assetCategory: "Real estate (appreciating)",
        riskNote:
          "Long duration, rate-sensitive; equity accrues slowly in early years.",
      },
      sv: {
        name: "Bostadslån",
        purchase: "Lägenhet i stan",
        use: "Permanentbostad",
        assetCategory: "Fastighet (värdestigande)",
        riskNote:
          "Lång löptid och räntekänsligt; eget kapital byggs upp långsamt i början.",
      },
    },
  },
  {
    id: "auto",
    principal: 35000,
    annualRate: 0.069,
    years: 6,
    frequency: 12,
    annualIncome: 90000,
    text: {
      en: {
        name: "Auto Loan",
        purchase: "Electric sedan",
        use: "Personal transport",
        assetCategory: "Vehicle (depreciating)",
        riskNote: "Depreciating collateral; shorter term caps total exposure.",
      },
      sv: {
        name: "Billån",
        purchase: "Elbil",
        use: "Personlig transport",
        assetCategory: "Fordon (värdeminskande)",
        riskNote:
          "Säkerheten minskar i värde; kortare löptid begränsar den totala exponeringen.",
      },
    },
  },
  {
    id: "student",
    principal: 40000,
    annualRate: 0.038,
    years: 12,
    frequency: 12,
    annualIncome: 65000,
    text: {
      en: {
        name: "Education Loan",
        purchase: "MSc Finance, 2-year programme",
        use: "Human capital investment",
        assetCategory: "Intangible asset",
        riskNote: "Low rate, deferred earning uplift; long payoff horizon.",
      },
      sv: {
        name: "Studielån",
        purchase: "Masterprogram i finans, 2 år",
        use: "Investering i humankapital",
        assetCategory: "Immateriell tillgång",
        riskNote:
          "Låg ränta och fördröjd inkomstökning; lång återbetalningstid.",
      },
    },
  },
];

export function loanText(loan, language = "en") {
  const text = loan?.text ?? {};

  return text[language] ?? text.en ?? {};
}

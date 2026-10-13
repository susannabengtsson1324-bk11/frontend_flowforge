export function makeCurrencyFormatter(language, currency) {
  const locale = language === "sv" ? "sv-SE" : "en-US";
  return (value, digits = 0) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    }).format(Number.isFinite(value) ? value : 0);
}

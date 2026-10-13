const LOCALES = { en: "en-US", sv: "sv-SE" };

// Returns format(value, digits) for the chosen language and currency.
// Creating an Intl.NumberFormat is slow, so one is made per number of digits
// and reused (charts call this many times per render).
export function makeCurrencyFormatter(language, currency) {
  const locale = LOCALES[language] ?? LOCALES.en;
  const formatters = new Map();

  function formatterFor(digits) {
    if (!formatters.has(digits)) {
      formatters.set(
        digits,
        new Intl.NumberFormat(locale, {
          style: "currency",
          currency,
          maximumFractionDigits: digits,
          minimumFractionDigits: digits,
        }),
      );
    }

    return formatters.get(digits);
  }

  // A value that is not a number is shown as zero, which keeps chart axes
  // and tooltips from breaking.
  return (value, digits = 0) => {
    const number = Number(value);

    return formatterFor(digits).format(Number.isFinite(number) ? number : 0);
  };
}
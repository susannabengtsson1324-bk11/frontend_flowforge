import { LOCALES } from "./finance.js";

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

// ---- Forgiving amounts ----

const CURRENCY = "(?:kr|sek|usd|eur|\\$|€)?";
const AMOUNT = new RegExp(
  `^${CURRENCY} ?([+-]?) ?${CURRENCY} ?(\\d[\\d., ]*|[.,]\\d+)(tkr|mkr|mn|k|m)? ?${CURRENCY}$`,
);
const MULTIPLIERS = { k: 1e3, tkr: 1e3, m: 1e6, mn: 1e6, mkr: 1e6 };

// True for digits grouped in threes, such as "10 000" or "1,234,567".
const isGrouped = (text, mark) => {
  const [first, ...rest] = text.split(mark);
  return /^[1-9]\d{0,2}$/.test(first) && rest.every((g) => /^\d{3}$/.test(g));
};

// Reads an amount the way people write it: "10 000 kr", "-2.5k", "$1,234.50".
// Returns NaN when the text can't be read, so a guess is never saved.
// "1,234" and "1.234" differ by language: English reads the comma as a
// thousands mark, Swedish reads the period as one.
export function parseAmount(value, language = "en") {
  const text = String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[−–]/g, "-")
    .replace(/\s+/g, " ");
  const match = AMOUNT.exec(text);
  if (!match) return NaN;

  const [, sign, digits, unit] = match;
  let number = digits.trim();
  const thousands = language === "sv" ? "." : ",";
  const lastComma = number.lastIndexOf(",");
  const lastPeriod = number.lastIndexOf(".");
  let decimal = "";

  if (lastComma >= 0 && lastPeriod >= 0) {
    decimal = lastComma > lastPeriod ? "," : ".";
  } else if (lastComma >= 0 || lastPeriod >= 0) {
    const mark = lastComma >= 0 ? "," : ".";
    const repeated = number.split(mark).length > 2;
    const groups = mark === thousands && isGrouped(number, mark);
    if (!repeated && !groups) decimal = mark;
  }

  let fraction = "";
  if (decimal) {
    const parts = number.split(decimal);
    if (parts.length !== 2 || !/^\d*$/.test(parts[1])) return NaN;
    [number, fraction] = parts;
  }

  const marks = [...new Set(number.replace(/\d/g, ""))];
  if (marks.length > 1) return NaN;
  if (marks.length === 1) {
    if (!isGrouped(number, marks[0])) return NaN;
    number = number.split(marks[0]).join("");
  }

  const result =
    Number(`${number || 0}.${fraction || 0}`) * (MULTIPLIERS[unit] ?? 1);
  return sign === "-" && result !== 0 ? -result : result;
}

// Writes a stored number so that parseAmount() reads it back unchanged.
export function amountToInput(value, language = "en") {
  const text = String(value ?? "");
  return language === "sv" ? text.replace(".", ",") : text;
}

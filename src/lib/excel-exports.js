import { calculateNpv } from "./finance.js";

const HEADERS = {
  en: {
    year: "Year",
    type: "Type",
    amount: "Amount",
    cumulative: "Cumulative",
    factor: "Discount factor",
    pv: "Present value",
    initial: "Initial investment",
    inflow: "Inflow",
    outflow: "Outflow",
    npv: "NPV",
  },
  sv: {
    year: "År",
    type: "Typ",
    amount: "Belopp",
    cumulative: "Ackumulerat",
    factor: "Diskonteringsfaktor",
    pv: "Nuvärde",
    initial: "Startinvestering",
    inflow: "Inflöde",
    outflow: "Utflöde",
    npv: "NPV",
  },
};

// Swedish Excel expects ";" between cells and "," as the decimal mark, so a
// file with commas and dots opens as one broken column there.
const CSV_FORMATS = {
  en: { delimiter: ",", decimal: "." },
  sv: { delimiter: ";", decimal: "," },
};

// Lets Excel read the file as UTF-8, so å, ä and ö are not garbled.
const UTF8_BOM = "\uFEFF";

// Numbers stay numbers so the formula-injection guard never touches them.
export function buildCashflowRows(cashflows, rate, language = "en") {
  const text = HEADERS[language] ?? HEADERS.en;
  const discountRate = Number(rate) || 0;
  const sorted = [...cashflows].sort((a, b) => a.t - b.t);

  let running = 0;
  const body = sorted.map((flow) => {
    const amount = Number(flow.amount) || 0;
    const factor =
      discountRate > -1 ? (1 + discountRate) ** -(Number(flow.t) || 0) : NaN;
    running += amount;

    const type =
      Number(flow.t) === 0 && amount < 0
        ? text.initial
        : amount < 0
          ? text.outflow
          : text.inflow;

    return [flow.t, type, amount, running, factor, amount * factor];
  });

  return [
    [text.year, text.type, text.amount, text.cumulative, text.factor, text.pv],
    ...body,
    [text.npv, "", "", running, "", calculateNpv(discountRate, sorted)],
  ];
}

export function datedFilename(base, extension, date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  const stamp = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

  return `${base}-${stamp}.${extension}`;
}

// Options default to the English format, so toCSV(rows) works as before.
export function toCSV(rows, { delimiter = ",", decimal = "." } = {}) {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          let value = String(cell ?? "");

          if (typeof cell === "number" && decimal !== ".") {
            value = value.replace(".", decimal);
          }

          // Reduce CSV formula-injection risk for untrusted text cells.
          // Tab and carriage return can also start a formula in Excel.
          if (typeof cell === "string" && /^\s*[=+\-@\t\r]/.test(value)) {
            value = `'${value}`;
          }

          return `"${value.replace(/"/g, '""')}"`;
        })
        .join(delimiter),
    )
    .join("\r\n");
}

export function exportCSV(filename, rows, language = "en") {
  const format = CSV_FORMATS[language] ?? CSV_FORMATS.en;

  triggerDownload(
    new Blob([UTF8_BOM, toCSV(rows, format)], {
      type: "text/csv;charset=utf-8;",
    }),
    filename,
  );
}

export function exportJSON(filename, payload) {
  const json = JSON.stringify(payload, null, 2);

  triggerDownload(
    new Blob([json], { type: "application/json;charset=utf-8;" }),
    filename,
  );
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
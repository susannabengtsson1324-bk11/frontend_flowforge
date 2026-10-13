import assert from "node:assert/strict";
import { test } from "node:test";
import { buildCashflowRows, datedFilename, toCSV } from "./excel-exports.js";

test("quotes cells and escapes double quotes", () => {
  assert.equal(toCSV([['say "hi"', "a,b"]]), '"say ""hi""","a,b"');
});

test("joins rows with CRLF", () => {
  assert.equal(toCSV([["a"], ["b"]]), '"a"\r\n"b"');
});

test("writes null and undefined as empty cells", () => {
  assert.equal(toCSV([[null, undefined]]), '"",""');
});

test("prefixes formula-like text with an apostrophe", () => {
  assert.equal(
    toCSV([["=SUM(A1)", "+1", "-1", "@x"]]),
    `"'=SUM(A1)","'+1","'-1","'@x"`,
  );
});

test("also guards text that starts with a tab or carriage return", () => {
  assert.equal(toCSV([["\t=1", "\r=1"]]), `"'\t=1","'\r=1"`);
});

test("leaves real negative numbers untouched", () => {
  assert.equal(toCSV([[-5, 2.5]]), '"-5","2.5"');
});

test("uses ; and a decimal comma for the Swedish format", () => {
  assert.equal(
    toCSV([["a", -5, 2.5]], { delimiter: ";", decimal: "," }),
    '"a";"-5";"2,5"',
  );
});

test("does not change the decimal mark inside text cells", () => {
  assert.equal(
    toCSV([["1.5 kr", 1.5]], { delimiter: ";", decimal: "," }),
    '"1.5 kr";"1,5"',
  );
});

test("builds a dated filename", () => {
  assert.equal(
    datedFilename("flowforge-cashflows", "csv", new Date(2026, 9, 5)),
    "flowforge-cashflows-2026-10-05.csv",
  );
});

test("builds cash-flow rows with cumulative, factor, PV and NPV", () => {
  const rows = buildCashflowRows(
    [
      { t: 1, amount: 1100 },
      { t: 0, amount: -1000 },
    ],
    0.1,
  );

  assert.deepEqual(rows[0], [
    "Year",
    "Type",
    "Amount",
    "Cumulative",
    "Discount factor",
    "Present value",
  ]);
  assert.deepEqual(rows[1].slice(0, 4), [
    0,
    "Initial investment",
    -1000,
    -1000,
  ]);
  assert.equal(rows[2][1], "Inflow");
  assert.equal(rows[2][3], 100);
  assert.ok(Math.abs(rows[2][5] - 1000) < 1e-9);

  const total = rows.at(-1);
  assert.equal(total[0], "NPV");
  assert.ok(Math.abs(total[5]) < 1e-9);
});

test("uses Swedish headers when asked", () => {
  const rows = buildCashflowRows([{ t: 0, amount: -1 }], 0.05, "sv");
  assert.equal(rows[0][0], "År");
  assert.equal(rows[1][1], "Startinvestering");
  assert.equal(rows[0][2], "Belopp");
  assert.equal(rows[0][3], "Ackumulerat");
  assert.equal(rows[0][4], "Diskonteringsfaktor");
  assert.equal(rows[0][5], "Nuvärde");
});

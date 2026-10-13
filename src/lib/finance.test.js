import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  comfortBands,
  fmtCurrency,
  fmtNum,
  fmtPct,
  setFormatLocale,
} from "./finance.js";

afterEach(() => setFormatLocale("en", "USD"));

test("defaults stay English and US dollars", () => {
  assert.equal(fmtCurrency(1234), "$1,234");
  assert.equal(fmtPct(0.05), "5.00%");
  assert.equal(fmtNum(1234.5), "1,234.5");
});

test("non-finite values still give a dash", () => {
  assert.equal(fmtCurrency(NaN), "—");
  assert.equal(fmtPct(Infinity), "—");
  assert.equal(fmtNum("x"), "—");
});

test("Swedish uses kronor and decimal commas", () => {
  setFormatLocale("sv", "SEK");

  assert.match(fmtCurrency(1234), /^1\s234\skr$/);
  assert.match(fmtPct(0.05), /^5,00\s%$/);
  assert.match(fmtNum(1234.5), /^1\s234,5$/);
});

test("an unknown language falls back to English formatting", () => {
  setFormatLocale("de", "EUR");

  assert.match(fmtCurrency(1234), /€1,234/);
});

test("comfortBands returns a stable key for translation", () => {
  assert.equal(comfortBands(20, 100).key, "comfortable");
  assert.equal(comfortBands(30, 100).key, "stretched");
  assert.equal(comfortBands(50, 100).key, "overextended");
  assert.equal(comfortBands(20, 100).band, "Comfortable");
});

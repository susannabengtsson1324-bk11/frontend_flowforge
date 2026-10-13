import assert from "node:assert/strict";
import { test } from "node:test";
import { makeCurrencyFormatter } from "./currency-formatter.js";

test("formats English dollars with the requested digits", () => {
  const format = makeCurrencyFormatter("en", "USD");

  assert.equal(format(1234), "$1,234");
  assert.equal(format(1234.5, 2), "$1,234.50");
});

test("formats Swedish kronor", () => {
  const format = makeCurrencyFormatter("sv", "SEK");

  assert.match(format(1234), /^1\s234\skr$/);
  assert.match(format(1234.5, 2), /^1\s234,50\skr$/);
});

test("an unknown language falls back to English", () => {
  assert.equal(makeCurrencyFormatter("de", "USD")(5), "$5");
});

test("numbers in text are read, anything else shows as zero", () => {
  const format = makeCurrencyFormatter("en", "USD");

  assert.equal(format("12"), "$12");
  assert.equal(format(NaN), "$0");
  assert.equal(format(undefined), "$0");
  assert.equal(format(Infinity), "$0");
});

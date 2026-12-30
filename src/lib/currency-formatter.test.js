import assert from "node:assert/strict";
import { test } from "node:test";
import {
  amountToInput,
  makeCurrencyFormatter,
  parseAmount,
} from "./currency-formatter.js";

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

test("reads amounts the way people write them", () => {
  const cases = [
    ["10 000 kr", 10000],
    ["-10 000", -10000],
    ["\u221210\u00a0000", -10000],
    ["$1,234.50", 1234.5],
    ["-$5", -5],
    ["1,234,567", 1234567],
    ["2.5k", 2500],
    ["3 tkr", 3000],
    ["1.5m", 1500000],
    ["10,5", 10.5],
    ["0", 0],
    [".5", 0.5],
  ];
  for (const [text, expected] of cases) {
    assert.equal(parseAmount(text, "en"), expected, text);
  }
});

test("thousands and decimal marks follow the language", () => {
  assert.equal(parseAmount("10,000", "en"), 10000);
  assert.equal(parseAmount("10.000", "en"), 10);
  assert.equal(parseAmount("10.000", "sv"), 10000);
  assert.equal(parseAmount("10,000", "sv"), 10);
  assert.equal(parseAmount("1.234,50", "sv"), 1234.5);
  assert.equal(parseAmount("0,500", "en"), 0.5);
});

test("text that can't be read is never guessed", () => {
  for (const text of [
    "",
    "abc",
    "10 5",
    "1,2,3",
    "1.2.3",
    "12x",
    "--5",
    "1e5",
    null,
  ]) {
    assert.ok(Number.isNaN(parseAmount(text, "en")), String(text));
  }
});

test("a stored amount survives being edited", () => {
  for (const language of ["en", "sv"]) {
    for (const value of [-10000, 0, 12.345, 1234.567, 0.5]) {
      assert.equal(
        parseAmount(amountToInput(value, language), language),
        value,
      );
    }
  }
});

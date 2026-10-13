import assert from "node:assert/strict";
import { test } from "node:test";
import { LOAN_PRESETS, loanText } from "./loan-presets.js";

test("every preset has a unique id and sensible numbers", () => {
  const ids = LOAN_PRESETS.map((loan) => loan.id);
  assert.equal(new Set(ids).size, ids.length);

  for (const loan of LOAN_PRESETS) {
    assert.ok(loan.principal > 0, loan.id);
    assert.ok(loan.annualRate >= 0 && loan.annualRate < 1, loan.id);
    assert.ok(loan.years > 0, loan.id);
    assert.ok(loan.frequency >= 1, loan.id);
    assert.ok(loan.annualIncome > 0, loan.id);
  }
});

test("English and Swedish text have the same fields, none empty", () => {
  for (const loan of LOAN_PRESETS) {
    const keys = Object.keys(loan.text.en).sort();
    assert.deepEqual(Object.keys(loan.text.sv).sort(), keys, loan.id);

    for (const language of ["en", "sv"]) {
      for (const key of keys) {
        assert.ok(
          loan.text[language][key].trim(),
          `${loan.id}.${language}.${key}`,
        );
      }
    }
  }
});

test("loanText picks the language and falls back to English", () => {
  const [mortgage] = LOAN_PRESETS;

  assert.equal(loanText(mortgage, "sv").name, "Bostadslån");
  assert.equal(loanText(mortgage, "de").name, "Residential Mortgage");
  assert.deepEqual(loanText(null), {});
});

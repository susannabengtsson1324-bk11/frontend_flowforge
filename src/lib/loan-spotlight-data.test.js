import assert from "node:assert/strict";
import { test } from "node:test";
import { LOAN_SCENARIOS, scenarioName } from "./loan-spotlight-data.js";

test("every example loan has a name in English and Swedish", () => {
  const ids = LOAN_SCENARIOS.map((loan) => loan.id);
  assert.equal(new Set(ids).size, ids.length);

  for (const loan of LOAN_SCENARIOS) {
    assert.ok(loan.names.en.trim(), loan.id);
    assert.ok(loan.names.sv.trim(), loan.id);
    assert.equal(loan.names.en, loan.name, loan.id);
  }
});

test("scenarioName picks the language and falls back to English", () => {
  const [mortgage] = LOAN_SCENARIOS;

  assert.equal(scenarioName(mortgage, "sv"), "Bolån");
  assert.equal(scenarioName(mortgage, "de"), "Mortgage");
  assert.equal(scenarioName({ name: "Plain" }, "sv"), "Plain");
  assert.equal(scenarioName(null), "");
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateNpv,
  discountFactor,
  effectiveAnnualRate,
  nextFreeYear,
} from "./finance.js";

test("discountFactor: yearly compounding is 1 / (1 + r)^t", () => {
  assert.ok(Math.abs(discountFactor(0.1, 2) - 1 / 1.21) < 1e-12);
});

test("discountFactor: monthly and continuous compounding", () => {
  const monthly = (1 + 0.12 / 12) ** -12;
  assert.ok(
    Math.abs(discountFactor(0.12, 1, { frequency: 12 }) - monthly) < 1e-12,
  );
  assert.ok(
    Math.abs(
      discountFactor(0.05, 3, { compounding: "continuous" }) - Math.exp(-0.15),
    ) < 1e-12,
  );
});

test("discountFactor: impossible rates give NaN, bad frequency counts as yearly", () => {
  assert.ok(Number.isNaN(discountFactor(-1, 1)));
  assert.equal(discountFactor(0.1, 1, { frequency: 0 }), 1 / 1.1);
});

test("effectiveAnnualRate matches the compounding", () => {
  assert.ok(Math.abs(effectiveAnnualRate(0.05) - 0.05) < 1e-12);
  assert.ok(
    Math.abs(
      effectiveAnnualRate(0.05, { compounding: "continuous" }) -
        (Math.exp(0.05) - 1),
    ) < 1e-12,
  );
});

test("calculateNpv: default is yearly, options change the discounting", () => {
  const flows = [
    { t: 0, amount: -100 },
    { t: 1, amount: 110 },
  ];
  assert.ok(Math.abs(calculateNpv(0.1, flows)) < 1e-9);
  assert.ok(
    calculateNpv(0.1, flows, { compounding: "continuous" }) !==
      calculateNpv(0.1, flows),
  );
  assert.ok(Number.isNaN(calculateNpv(-1, flows)));
});

test("nextFreeYear finds the first unused year", () => {
  const flows = [{ t: 0 }, { t: 1 }, { t: 3 }];
  assert.equal(nextFreeYear(flows), 2);
  assert.equal(nextFreeYear(flows, 3), 4);
  assert.equal(nextFreeYear([]), 0);
});

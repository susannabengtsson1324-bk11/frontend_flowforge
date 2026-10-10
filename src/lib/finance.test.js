import assert from "node:assert/strict";
import { test } from "node:test";
import {
  afterTaxRate,
  annualPayment,
  annuityPresentValue,
  aprFromEAR,
  calculateIrr,
  calculateNpv,
  earFromAPR,
  fmtCurrency,
  fmtPct,
  futureValue,
  growingAnnuityPresentValue,
  growingPerpetuityPresentValue,
  loanSchedule,
  perpetuityPresentValue,
  presentValue,
  sinkingFundPMT,
} from "./finance.js";

const near = (actual, expected, tolerance = 1e-6) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  );

test("presentValue and futureValue are inverses", () => {
  near(futureValue(1000, 0.05, 3), 1157.625);
  near(presentValue(futureValue(1000, 0.05, 3), 0.05, 3), 1000);
});

test("calculateNpv discounts each flow by its t", () => {
  const flows = [
    { t: 0, amount: -1000 },
    { t: 1, amount: 600 },
    { t: 2, amount: 600 },
  ];

  near(calculateNpv(0.1, flows), -1000 + 600 / 1.1 + 600 / 1.21);
});

test("calculateNpv falls back to row position when t is missing", () => {
  const flows = [{ amount: -100 }, { amount: 110 }];

  near(calculateNpv(0.1, flows), 0);
});

test("calculateNpv returns NaN for a rate at or below -100%", () => {
  assert.ok(Number.isNaN(calculateNpv(-1, [{ t: 1, amount: 1 }])));
});

test("calculateNpv treats bad amounts as zero", () => {
  near(calculateNpv(0.1, [{ t: 0, amount: "abc" }, { t: 1, amount: 110 }]), 100);
});

test("calculateIrr makes NPV about zero at the result", () => {
  const flows = [
    { t: 0, amount: -1000 },
    { t: 1, amount: 400 },
    { t: 2, amount: 500 },
    { t: 3, amount: 600 },
  ];
  const irr = calculateIrr(flows);

  assert.ok(Number.isFinite(irr));
  near(calculateNpv(irr, flows), 0, 1e-4);
});

test("calculateIrr is NaN without both signs", () => {
  assert.ok(Number.isNaN(calculateIrr([{ t: 0, amount: 100 }])));
  assert.ok(Number.isNaN(calculateIrr([{ t: 0, amount: -100 }])));
});

test("earFromAPR and aprFromEAR round-trip", () => {
  const ear = earFromAPR(0.12, 12);

  near(ear, 0.126825030131969);
  near(aprFromEAR(ear, 12), 0.12);
});

test("APR/EAR conversions reject non-positive periods", () => {
  assert.ok(Number.isNaN(earFromAPR(0.1, 0)));
  assert.ok(Number.isNaN(aprFromEAR(0.1, 0)));
  assert.ok(Number.isNaN(aprFromEAR(-1, 12)));
});

test("afterTaxRate reduces the rate by the tax rate", () => {
  near(afterTaxRate(0.1, 0.25), 0.075);
});

test("annuityPresentValue handles zero rate and invalid input", () => {
  near(annuityPresentValue(0.05, 10, 100), 772.173492918482);
  near(annuityPresentValue(0, 10, 100), 1000);
  assert.ok(Number.isNaN(annuityPresentValue(0.05, 0, 100)));
  assert.ok(Number.isNaN(annuityPresentValue(-1, 10, 100)));
});

test("growingAnnuityPresentValue handles rate equal to growth", () => {
  near(growingAnnuityPresentValue(0.05, 0.05, 10, 100), (100 * 10) / 1.05);
  assert.ok(Number.isNaN(growingAnnuityPresentValue(0.05, -1, 10, 100)));
});

test("growingAnnuityPresentValue matches a manual sum", () => {
  let expected = 0;

  for (let t = 1; t <= 5; t += 1) {
    expected += (100 * 1.02 ** (t - 1)) / 1.06 ** t;
  }

  near(growingAnnuityPresentValue(0.06, 0.02, 5, 100), expected, 1e-6);
});

test("perpetuities are NaN when undefined", () => {
  near(perpetuityPresentValue(0.05, 100), 2000);
  assert.ok(Number.isNaN(perpetuityPresentValue(0, 100)));
  near(growingPerpetuityPresentValue(0.07, 0.02, 100), 2000);
  assert.ok(Number.isNaN(growingPerpetuityPresentValue(0.02, 0.02, 100)));
});

test("loanSchedule pays the balance to exactly zero", () => {
  const { rows, pmt, totals } = loanSchedule(250000, 0.055, 20, 12);

  assert.equal(rows.length, 240);
  assert.equal(rows.at(-1).balance, 0);
  near(pmt, 1719.72, 0.01);
  near(totals.principal, 250000, 1e-6);
  near(totals.payment, totals.principal + totals.interest, 1e-6);
});

test("loanSchedule handles zero rate and zero term", () => {
  const flat = loanSchedule(1200, 0, 1, 12);

  near(flat.pmt, 100);
  near(flat.totals.interest, 0);
  assert.deepEqual(loanSchedule(1000, 0.05, 0).rows, []);
});

test("annualPayment is the per-period payment times frequency", () => {
  const { pmt } = loanSchedule(100000, 0.04, 10, 12);

  near(annualPayment(100000, 0.04, 10, 12), pmt * 12);
});

test("sinkingFundPMT builds up to the target", () => {
  const pmt = sinkingFundPMT(10000, 0.01, 12);
  let balance = 0;

  for (let i = 0; i < 12; i += 1) balance = balance * 1.01 + pmt;

  near(balance, 10000, 1e-6);
  near(sinkingFundPMT(1200, 0, 12), 100);
  assert.equal(sinkingFundPMT(1000, 0.01, 0), 0);
});

test("formatters return a dash for non-finite values", () => {
  assert.equal(fmtCurrency(NaN), "—");
  assert.equal(fmtPct(Infinity), "—");
  assert.equal(fmtCurrency(1234), "$1,234");
  assert.equal(fmtPct(0.1234), "12.34%");
});

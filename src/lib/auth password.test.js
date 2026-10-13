import assert from "node:assert/strict";
import test from "node:test";
import {
  checkNewPassword,
  isPasswordLongEnough,
  MIN_PASSWORD_LENGTH,
} from "./auth-api.js";

const long = "a".repeat(MIN_PASSWORD_LENGTH);

test("isPasswordLongEnough checks the minimum length", () => {
  assert.equal(isPasswordLongEnough(long), true);
  assert.equal(isPasswordLongEnough(long.slice(1)), false);
  assert.equal(isPasswordLongEnough(undefined), false);
});

test("checkNewPassword reports the first problem", () => {
  assert.equal(checkNewPassword("short", "short"), "tooShort");
  assert.equal(checkNewPassword(long, long + "x"), "mismatch");
  assert.equal(checkNewPassword(long, long), null);
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { safeReturnTo } from "./auth-return-to.js";

const origin = "https://app.example.com";

function at(returnTo) {
  const search =
    returnTo === undefined ? "" : `?returnTo=${encodeURIComponent(returnTo)}`;
  return safeReturnTo({ origin, search });
}

test("falls back to / when returnTo is missing", () => {
  assert.equal(at(), "/");
});

test("allows a same-origin path with its query", () => {
  assert.equal(at("/dashboard?tab=loan"), "/dashboard?tab=loan");
});

test("allows an absolute URL on the same origin", () => {
  assert.equal(at(`${origin}/consent?ctx=1`), "/consent?ctx=1");
});

test("rejects another origin", () => {
  assert.equal(at("https://evil.example.com/steal"), "/");
});

test("rejects protocol-relative URLs", () => {
  assert.equal(at("//evil.example.com"), "/");
});

test("rejects protocol-relative URLs hidden behind a dot segment", () => {
  assert.equal(at("/.//evil.example.com"), "/");
});

test("rejects javascript: URLs", () => {
  assert.equal(at("javascript:alert(1)"), "/");
});

test("rejects paths containing backslashes", () => {
  assert.equal(at("/\\evil.example.com"), "/");
});

test("strips access_token and from_url from the target", () => {
  assert.equal(
    at("/consent?ctx=1&access_token=abc&from_url=%2Fx"),
    "/consent?ctx=1",
  );
});

test("does not send a signed-in visitor back to a sign-in page", () => {
  for (const path of [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password?token=abc",
  ]) {
    assert.equal(at(path), "/");
  }
});

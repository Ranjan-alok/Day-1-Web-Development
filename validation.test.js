import test from "node:test";
import assert from "node:assert/strict";
import { validateSearchInput } from "../src/utils/validation.js";

test("valid search text is accepted and trimmed", () => {
  assert.deepEqual(validateSearchInput("  Rick  "), {
    valid: true, value: "Rick", message: ""
  });
});
test("empty input is rejected", () => {
  assert.equal(validateSearchInput("").valid, false);
});
test("whitespace-only input is rejected", () => {
  assert.equal(validateSearchInput("   ").valid, false);
});
test("input longer than 100 characters is rejected", () => {
  assert.equal(validateSearchInput("a".repeat(101)).valid, false);
});
test("exactly 100 characters is accepted", () => {
  assert.equal(validateSearchInput("a".repeat(100)).valid, true);
});
test("non-string input is rejected", () => {
  assert.equal(validateSearchInput(42).valid, false);
});
test("control characters are rejected", () => {
  assert.equal(validateSearchInput("Rick\u0001Morty").valid, false);
});
test("unicode names are accepted", () => {
  assert.equal(validateSearchInput("梅").valid, true);
});
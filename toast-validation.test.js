import test from "node:test";
import assert from "node:assert/strict";
import { showToast } from "../src/ui/toast.js";

test("empty toast message is rejected", () => assert.throws(() => showToast(""), TypeError));
test("whitespace toast message is rejected", () => assert.throws(() => showToast("   "), TypeError));
test("very large toast message is rejected", () => assert.throws(() => showToast("A".repeat(10000)), TypeError));
test("wrong-type toast message is rejected", () => assert.throws(() => showToast(123), TypeError));
test("object toast message is rejected", () => assert.throws(() => showToast({ message: "Hello" }), TypeError));

import test from "node:test";
import assert from "node:assert/strict";
import { isValid } from "../src/safety/validator.js";

test("accepts a valid AI response", () => {
  assert.equal(
    isValid({
      priority: "High",
      reason: "Critical security issue"
    }),
    true
  );
});

test("rejects an unsupported priority", () => {
  assert.equal(
    isValid({
      priority: "Urgent",
      reason: "Important task"
    }),
    false
  );
});

test("rejects a missing reason", () => {
  assert.equal(
    isValid({ priority: "High" }),
    false
  );
});

test("rejects null responses", () => {
  assert.equal(isValid(null), false);
});

test("rejects array responses", () => {
  assert.equal(isValid(["High"]), false);
});

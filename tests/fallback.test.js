
import test from "node:test";
import assert from "node:assert/strict";
import { fallback } from "../src/safety/fallback.js";

test("returns a safe default recommendation", () => {
  const result = fallback();

  assert.equal(result.priority, "Medium");
  assert.equal(result.source, "fallback");
  assert.ok(result.reason.length > 0);
});

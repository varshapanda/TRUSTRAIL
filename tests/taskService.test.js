
import test from "node:test";
import assert from "node:assert/strict";

import {
  createSuggestion,
  applyRecommendation
} from "../src/services/taskService.js";

const originalTasks = [
  {
    id: 1,
    title: "Fix login bug",
    priority: "Low",
    status: "Pending"
  }
];

test("creates a separate AI suggestion", () => {
  const suggestion = createSuggestion(1, {
    priority: "High",
    reason: "Security issue",
    source: "ai"
  });

  assert.equal(suggestion.suggestedPriority, "High");
  assert.equal(suggestion.status, "Pending Approval");
});

test("does not update original data without approval", () => {
  const suggestion = createSuggestion(1, {
    priority: "High",
    reason: "Security issue"
  });

  const result = applyRecommendation(
    originalTasks,
    suggestion,
    false
  );

  assert.equal(result.applied, false);
  assert.equal(originalTasks[0].priority, "Low");
});

test("updates data after explicit approval", () => {
  const suggestion = createSuggestion(1, {
    priority: "High",
    reason: "Security issue"
  });

  const result = applyRecommendation(
    originalTasks,
    suggestion,
    true
  );

  assert.equal(result.applied, true);
  assert.equal(result.tasks[0].priority, "High");

  // Original task object remains unchanged.
  assert.equal(originalTasks[0].priority, "Low");
});

test("rejects suggestions for nonexistent tasks", () => {
  const suggestion = createSuggestion(99, {
    priority: "High",
    reason: "Security issue"
  });

  assert.throws(
    () => applyRecommendation(originalTasks, suggestion, true),
    /Task not found/
  );
});

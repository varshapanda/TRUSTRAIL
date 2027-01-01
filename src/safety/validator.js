
const ALLOWED_PRIORITIES = ["Low", "Medium", "High"];

export function isValid(answer) {
  // Check whether the response exists and is an object.
  if (
    !answer ||
    typeof answer !== "object" ||
    Array.isArray(answer)
  ) {
    return false;
  }

  // Check whether priority is an accepted value.
  if (!ALLOWED_PRIORITIES.includes(answer.priority)) {
    return false;
  }

  // Check whether reason is a non-empty string.
  if (
    typeof answer.reason !== "string" ||
    answer.reason.trim().length === 0
  ) {
    return false;
  }

  return true;
}

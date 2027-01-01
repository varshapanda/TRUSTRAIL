
export function fallback() {
  return {
    priority: "Medium",
    reason: "AI recommendation unavailable. Using the default priority.",
    source: "fallback"
  };
}


export async function getAIRecommendation(context) {
  // Simulate an AI model processing the task.
  await new Promise((resolve) => setTimeout(resolve, 500));

  const title = context.title.toLowerCase();
  const description = context.description.toLowerCase();

  // Simulate a model failure when testing fallback behaviour.
  if (title.includes("[fail]")) {
    throw new Error("AI model request failed");
  }

  // Simulate an invalid AI response when testing validation.
  if (title.includes("[invalid]")) {
    return {
      priority: "Urgent",
      reason: "This is an intentionally invalid response"
    };
  }

  let priority = "Low";
  let reason = "The task does not appear to require immediate attention.";

  if (
    title.includes("urgent") ||
    title.includes("critical") ||
    description.includes("security")
  ) {
    priority = "High";
    reason = "The task contains urgent or security-related keywords.";
  } else if (
    title.includes("bug") ||
    title.includes("fix") ||
    description.includes("issue")
  ) {
    priority = "Medium";
    reason = "The task involves fixing an issue.";
  }

  return {
    priority,
    reason
  };
}

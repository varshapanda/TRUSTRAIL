
const ALLOWED_PRIORITIES = ["Low", "Medium", "High"];

export function buildContext(task) {
  if (!task || typeof task !== "object") {
    throw new Error("Invalid task provided");
  }

  if (
    typeof task.title !== "string" ||
    typeof task.description !== "string"
  ) {
    throw new Error("Task title and description are required");
  }

  // Only explicitly approved fields are exposed to the AI.
  return {
    title: task.title.trim(),
    description: task.description.trim(),
    currentPriority: ALLOWED_PRIORITIES.includes(task.priority)
      ? task.priority
      : "Medium"
  };
}

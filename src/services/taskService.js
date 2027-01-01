
export function createSuggestion(taskId, recommendation) {
  return {
    taskId,
    suggestedPriority: recommendation.priority,
    reason: recommendation.reason,
    source: recommendation.source || "ai",
    status: "Pending Approval"
  };
}

export function applyRecommendation(tasks, suggestion, approved) {
  // Never modify original data without explicit approval.
  
  if (!approved) {
    return {
      tasks,
      applied: false,
      message: "Recommendation was not approved. Original task remains unchanged."
    };

    
  }


  const allowedPriorities = ["Low", "Medium", "High"];

  if (!allowedPriorities.includes(suggestion.suggestedPriority)) {
    throw new Error("Invalid priority. Cannot update task.");
  }


  const taskExists = tasks.some(
    (task) => task.id === suggestion.taskId
  );

  if (!taskExists) {
    throw new Error("Task not found");
  }

  const updatedTasks = tasks.map((task) => {
    if (task.id !== suggestion.taskId) {
      return task;
    }

    return {
      ...task,
      priority: suggestion.suggestedPriority
    };
  });

  return {
    tasks: updatedTasks,
    applied: true,
    message: "Recommendation approved and applied successfully."
  };
}

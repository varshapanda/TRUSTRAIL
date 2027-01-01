
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { buildContext } from "./ai/contextBuilder.js";
import { getAIRecommendation } from "./ai/aiService.js";
import { isValid } from "./safety/validator.js";
import { fallback } from "./safety/fallback.js";
import {
  createSuggestion,
  applyRecommendation
} from "./services/taskService.js";
import {
  logInfo,
  logError,
  logWarning
} from "./utils/logger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.join(__dirname, "../data/tasks.json");

async function main() {
  const rl = readline.createInterface({
    input: stdin,
    output: stdout
  });

  try {
    logInfo("TRUSTRAIL started");

    const fileContent = await fs.readFile(DATA_PATH, "utf-8");
    const tasks = JSON.parse(fileContent);

    if (!Array.isArray(tasks) || tasks.length === 0) {
      throw new Error("No tasks available");
    }

    const task = tasks[0];

    console.log("\n--- ORIGINAL TASK ---");
    console.log(task);

    // Step 1: Build safe context.
    const context = buildContext(task);

    logInfo("Safe context created");

    // Step 2: Request an AI recommendation.
    let recommendation;

    try {
      const answer = await getAIRecommendation(context);

      // Step 3: Validate AI output.
      if (isValid(answer)) {
        recommendation = {
          ...answer,
          source: "ai"
        };

        logInfo("AI response passed validation");
      } else {
        logWarning("Invalid AI response detected");
        recommendation = fallback();
      }
    } catch (error) {
      logError(`AI request failed: ${error.message}`);
      recommendation = fallback();
    }

    // Step 4: Create a separate suggestion.
    const suggestion = createSuggestion(task.id, recommendation);

    console.log("\n--- AI RECOMMENDATION ---");
    console.log(suggestion);

    // Step 5: Ask for human approval.
    const answer = await rl.question(
      "\nDo you want to apply this recommendation? (yes/no): "
    );

    const approved = answer.trim().toLowerCase() === "yes";

    // Step 6: Apply only after approval.
    const result = applyRecommendation(
      tasks,
      suggestion,
      approved
    );

    if (result.applied) {
      await fs.writeFile(
        DATA_PATH,
        JSON.stringify(result.tasks, null, 2)
      );
    }

    console.log("\n--- RESULT ---");
    console.log(result.message);

    console.log("\n--- FINAL TASK DATA ---");
    console.log(result.tasks);

    logInfo("TRUSTRAIL execution completed");
  } catch (error) {
    logError(error.message);
  } finally {
    rl.close();
  }
}

main();

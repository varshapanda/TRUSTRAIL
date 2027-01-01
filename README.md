
# TRUSTRAIL

### Trustworthy AI Integration Proof of Concept

TRUSTRAIL is a lightweight Node.js application demonstrating
safe AI integration through controlled context exposure,
output validation, failure handling, and human-approved
data updates.

## Features

- Controlled context exposure: Only approved task fields
  are passed to the AI layer.
- Output validation: AI responses are checked against
  predefined rules before being accepted.
- Failure handling: Invalid responses and model failures
  trigger a safe fallback.
- Data protection: AI recommendations are stored separately
  from original application data.
- Human approval: Original task data is updated only after
  explicit user approval.
- Automated tests: Uses Node.js built-in test runner.

## Architecture

1. Load the original task.
2. Build a restricted AI context.
3. Request an AI recommendation.
4. Validate the model response.
5. Use fallback if the response is invalid or the request fails.
6. Present the recommendation for human approval.
7. Update original data only after approval.

## Technology Stack

- Node.js
- JavaScript (ES Modules)
- JSON
- Node.js built-in test runner

## Getting Started

No external dependencies or API keys are required.

Run the application:

```bash
npm start
```

Run the tests:

```bash
npm test
```

## Testing Failure Scenarios

To simulate an AI failure, add `[fail]` to the
first task title in `data/tasks.json`.

To simulate an invalid AI response, add `[invalid]`
to the first task title.

Run the application again to observe fallback behaviour.

## Safety Principles

- Never expose secrets or unnecessary private fields.
- Never trust unvalidated model output.
- Never allow AI to silently overwrite application data.
- Require explicit human approval before applying
  AI-generated recommendations.

## Project Scope

This is an educational proof of concept using a
simulated AI service. It demonstrates the safety
architecture without connecting to an external LLM.

## License

MIT

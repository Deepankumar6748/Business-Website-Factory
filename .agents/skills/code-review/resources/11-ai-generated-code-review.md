---
purpose: Verification guidelines for AI-generated code snippets.
use_when:
  - Evaluating changes proposed by AI models or agents
related_rules:
  - 01-code-quality.md
  - 09-testing.md
---

# AI-Generated Code Review

## Enforcing Quality Standards

AI-generated code must meet the exact same quality gates as human-written code:

1. **Verify logic**: Read and trace AI loops to ensure no memory overflows or redundant operations are introduced.
2. **Review dependencies**: Confirm the agent did not install random npm packages to solve simple layout issues.
3. **Run validation tests**: Confirm all code changes build cleanly (`npm run build`).
4. **No placeholder code**: Reject code containing `// TODO: Implement later` comments.

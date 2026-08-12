---
description: Git safety constraints. Always active — prevents destructive source-control behavior.
activation: always_on
---

# Rule 10 — Git Safety

## Pre-work inspection

- Inspect `git status` before beginning significant work.
- Understand the current state of the working tree before making changes.

## Destructive operations — require explicit approval

All of the following require explicit human approval before execution:

- `git push --force` or `--force-with-lease`
- `git reset --hard`
- `git rebase` on shared branches
- History rewriting of any kind
- Deleting remote branches
- Modifying remote repository settings

## File safety

- Never overwrite user changes blindly.
- Never delete unrelated files as a side effect of a task.
- Review diffs before making significant structural changes.
- Preserve research, documentation, and existing work unless explicitly instructed otherwise.

## Commits

- Do not create Git commits unless explicitly instructed by the user.
- When commits are made, write clear, factual commit messages describing what changed and why.

## Remotes

- Never modify remote repositories without explicit instruction.
- Never push to production branches (`main`, `master`) without explicit approval.
- Never deploy as a normal side effect of coding.

## Branch strategy

- Do not assume a branch strategy. Follow the project's established or instructed branch convention.
- Feature work should be isolated from the main branch until approved.

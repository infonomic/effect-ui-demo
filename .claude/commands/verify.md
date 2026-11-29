---
name: verify
description: Verify a change: lint, typecheck, build, and serve the build. Pass 'quick' to skip the serve check.
allowed-tools: Bash, Read
argument-hint: [optional quick]
---

Read `.agents/skills/verify/SKILL.md` from the repository root in full and
follow it. Treat `$ARGUMENTS` as the user’s arguments to that workflow.
Use Claude Code’s available tools for the actions described there.

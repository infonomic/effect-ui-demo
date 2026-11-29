# Agent Configuration

This directory contains the canonical repository workflows for every agent.
Agents discover skills under `.agents/skills/`; Claude commands and skills
read the same files through their entry points under `.claude/`.

## Entry Points

| Claude entry point | Shared source |
|---|---|
| `CLAUDE.md` | `AGENTS.md` |
| `.claude/rules/conventional-commits.md` | `.agents/rules/conventional-commits.md` |
| `.claude/skills/git-commit/` and `/commit` | `.agents/skills/git-commit/` |
| `.claude/skills/effect-ui/` | `.agents/skills/effect-ui/` |
| `/push` | `.agents/skills/git-push/` |
| `/lint-fix` | `.agents/skills/lint-fix/` |
| `/typecheck` | `.agents/skills/typecheck/` |
| `/verify` | `.agents/skills/verify/` |
| `/upgrade-effect-ui` | `.agents/skills/upgrade-effect-ui/` |

Claude's `.claude/launch.json` has no `.agents` equivalent; its run commands
are documented in `AGENTS.md`. Claude permission rules in
`.claude/settings*.json` are also not portable: each agent runtime enforces its
own sandbox and approval policy.

`CLAUDE.md` imports `AGENTS.md` with `@AGENTS.md`, so shared repository rules
live only in `AGENTS.md`; `CLAUDE.md` holds Claude-specific details alone. When
a workflow changes, update its body only in `.agents/skills/`. Change a Claude
adapter only when its command arguments, runtime metadata, or target path
changes. Keep the conventional-commits rule copies synchronised; the Claude
copy is loaded by Claude's rules mechanism.

## Effect UI Reference

Effect UI ships its agent guide inside the package, at
`node_modules/@effect/ui/AGENTS.md`, matching the installed snapshot. The
`effect-ui` skill points agents at it rather than copying it, so it never goes
stale after an upgrade.

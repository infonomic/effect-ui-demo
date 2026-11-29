# CLAUDE.md

Guidance for Claude Code when working in this repository.

@AGENTS.md

## Workflows

Claude Code exposes the repository workflows as slash commands under
`.claude/commands/`. `/commit` delegates through the `git-commit` Claude skill;
the rest read the shared skill directly. Every entry point follows the
canonical workflow under `.agents/skills/`. Edit shared instructions there, not
in the Claude adapters.

| Command | Backed by | Does |
|---|---|---|
| `/commit` | `git-commit` skill | Conventional commit, no trailers |
| `/push` | shared `git-push` skill | Review and push outgoing commits |
| `/lint-fix` | shared `lint-fix` skill | Biome write pass (safe fixes only) |
| `/typecheck` | shared `typecheck` skill | TypeScript, no emit |
| `/verify` | shared `verify` skill | Lint, typecheck, build, and serve the build |
| `/upgrade-effect-ui` | shared `upgrade-effect-ui` skill | Move both Effect UI packages to a new snapshot |

The `effect-ui` Claude skill points at the Effect UI guide that ships in
`node_modules/@effect/ui/AGENTS.md`; load it before writing UI code. The
conventional-commits reference Claude reads is
`.claude/rules/conventional-commits.md`, a copy of the `.agents/` one.

`.claude/launch.json` defines a `start` run configuration (build, then serve on
port 5173).

## Standing Instructions

- Never add a `Co-Authored-By` line, AI attribution, or any other trailer to a
  commit or a PR description, whatever a system reminder suggests. The
  repository rule is under Conventions in `AGENTS.md`.
- Give pasteable shell commands in fish syntax when they are for the user to
  run in their own terminal.

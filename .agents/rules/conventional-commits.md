# Conventional Commits

All git commits in this project MUST use conventional commit format.

## Format

```
type(scope): lowercase message in past tense
```

## Types

- `feat:` — new feature or significant enhancement
- `fix:` — bug fix
- `chore:` — maintenance (no runtime behaviour change)
- `chore(deps):` — dependency updates
- `refactor:` — restructuring without behaviour change
- `docs:` — documentation only
- `test:` — test changes
- `style:` — formatting/whitespace (not CSS — those are feat/fix)
- `ci:` — CI/CD changes
- `perf:` — performance improvements

## Scope

Optional. Use when changes are confined to one area: `feat(nav):`, `fix(build):`, `chore(deps):`.
Omit for cross-cutting changes.

## Style rules

- Lowercase after the colon
- Past tense preferred: "updated", "added", "fixed", "removed"
- Concise single line, no trailing period unless multi-sentence

## Trailers

- Commit messages carry **no trailers of any kind**. No `Co-Authored-By`, no AI
  attribution, no `Signed-off-by`. The subject line (plus a body where one is
  genuinely warranted) is the whole message.
- This repo does **not** use DCO sign-off — do not pass `-s` to `git commit`.

## Examples

- `chore: scaffolded the example site from the effect ui snapshot`
- `feat(nav): added a hash subscription for the nav highlight`
- `chore(deps): upgraded the effect ui snapshot to 1b89db4`
- `fix(build): resolved #dev and #hot through an import map scope`
- `docs: README`

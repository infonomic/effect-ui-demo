---
name: typecheck
description: Use when asked to typecheck, check TypeScript, or verify type safety in this repository.
---

Run from the repository root:

```
pnpm typecheck
```

This runs `tsc --noEmit` over `src/` with `strict` and
`exactOptionalPropertyTypes`, both of which Effect UI requires. Vite builds
without type checking, so a passing `pnpm build` says nothing about types.

Report any type errors found, grouped by file. An error inside an Effect UI
call is usually a wrong option shape; check it against
`node_modules/@effect/ui/AGENTS.md` and the package's `.d.ts` before changing
the code around it.

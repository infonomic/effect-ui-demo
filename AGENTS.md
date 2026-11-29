# AGENTS.md

The shared repository guide for every coding agent. `CLAUDE.md` imports this
file, so Claude Code and agents that read `AGENTS.md` see the same facts. Put
repository rules here; keep only Claude-specific details in `CLAUDE.md`.

## What This Is

A small example website built with [Effect](https://effect.website) and
[Effect UI](https://ui.effect.website) (`@effect/ui`, `@effect/ui-kit`): an app
bar, a hero with two calls to action, an About section, and a footer. It runs
**without a bundler**: `tsc` compiles `src/`, and a Node script writes an
import map so the browser loads the packages straight from `node_modules/`.

Effect UI is experimental and in public preview. Its packages are not on npm;
they are installed from pkg.pr.new snapshots pinned by commit SHA.

## Repo Map

A single pnpm package. Node 26, pnpm 12 (pinned by `packageManager`),
TypeScript 7, Effect 4.

| Path | What it is |
|---|---|
| `src/main.ts` | Browser entry: mounts `Site` and provides platform Layers. |
| `src/site.ts` | Root component: Model, messages, update, the hash subscription, and the page layout. |
| `src/components/` | Stateless view functions (`app-bar.ts` exports `AppBar`, and so on), and the shared `links.ts`. |
| `src/services/` | Platform services (`location-hash.ts` exports `LocationHash`) with their browser Layers. |
| `src/index.ts` | The original hello-world Effect program; not part of the site. |
| `scripts/build.ts` | Compiles `src/` to `build/`, walks the module graph, writes the import map into `build/index.html`. |
| `scripts/serve.ts` | Static server: `build/` at `/`, plus `/node_modules/` for the import map. |
| `index.html`, `style.css` | Page template (with the `<!-- importmap -->` placeholder) and the site styles. |
| `tsconfig.json`, `tsconfig.build.json` | Type checking (no emit) and the emitting build config. |

## Running Locally

```sh
pnpm install
pnpm build
pnpm start          # http://localhost:5173 (set PORT to change it)
```

## Commands

```sh
pnpm build          pnpm start          pnpm clean
pnpm typecheck      pnpm lint           pnpm lint:check
```

`pnpm lint` runs Biome with `--write` (safe fixes only, never `--unsafe`), so it
**modifies files**; `pnpm lint:check` is read-only. There are no automated
tests yet. Verification is lint, typecheck, build, and serving the build (the
`verify` skill).

## Conventions

- **Conventional commits**, lowercase, past tense: `feat(nav): added …`. The
  full reference is `.agents/rules/conventional-commits.md`.
- **No commit trailers of any kind.** No `Co-Authored-By`, no AI attribution,
  no `Signed-off-by` — don't pass `-s`. The same applies to PR descriptions: no
  AI attribution footer.
- **Biome** handles lint and format for JS/TS/JSON/CSS: single quotes, no
  semicolons, 100-column lines. Markdown is not formatted by it.
- **Effect UI code follows the installed guide**, not memory or web results:
  read the `effect-ui` skill before writing UI code.
- **File names are kebab-case; identifiers keep JS/TS casing.** `app-bar.ts`
  exports `AppBar`, `location-hash.ts` exports `LocationHash`. This overrides
  the PascalCase file names in the Effect UI guide's examples. Biome's
  `useFilenamingConvention` rule enforces it.
- **Folder layout follows the Effect UI guide** ("Organizing an app" in
  `node_modules/@effect/ui/AGENTS.md`): shared view functions in
  `components/`, services with their Layers in `services/`, platform Layers
  provided only in the entry module.

## Things That Bite

- **`@effect/ui` and `@effect/ui-kit` move together.** Both must be on the
  same snapshot SHA, or each fails to resolve the other. Upgrade them with the
  `upgrade-effect-ui` skill. pnpm's unmet-peer warning for them is expected.
- **`strict` and `exactOptionalPropertyTypes` are required** by Effect UI;
  without the second, component types are inferred too widely.
- **The import map is generated.** Never edit `build/index.html`. A bare
  specifier the browser can't resolve means `scripts/build.ts` missed it; fix
  the script, not the output.
- **`#dev` and `#hot` are `@effect/ui`'s private package imports.** The build
  maps them to the development targets (`devOn.js`, `hotOn.js`) in an import
  map scope.
- **`npx` is blocked here** by `devEngines` (pnpm only). Use `pnpm exec`, or
  call `node_modules/.bin/<tool>` from scripts.
- **No bundler means many requests.** The page loads about 630 modules one by
  one: fine for development, slow for production.
- **Subscriptions read services, never globals.** The Effect UI guide requires
  a subscription's source to be a service or the clock, so it can be tested;
  see `src/services/location-hash.ts`.

## Where to Look

| Question | Read |
|---|---|
| How do I write an Effect UI component, command, subscription, or test? | `node_modules/@effect/ui/AGENTS.md` (matches the installed snapshot) |
| Which kit components exist, and what parts does one have? | `node_modules/@effect/ui-kit/README.md`, then `node_modules/@effect/ui-kit/src/<Name>.ts` |
| What changed in a newer snapshot? | Effect-TS/ui on GitHub: commits and `.changeset/` |
| Effect itself | The installed `effect` source and `.d.ts` files |

## Agent Workflows

Reusable workflows live in `.agents/skills/`. Before performing one of these
tasks, read the matching `SKILL.md` completely and follow it:

| Task | Skill |
|---|---|
| Write or review Effect UI code | `.agents/skills/effect-ui/SKILL.md` |
| Commit changes | `.agents/skills/git-commit/SKILL.md` |
| Push commits | `.agents/skills/git-push/SKILL.md` |
| Apply lint fixes | `.agents/skills/lint-fix/SKILL.md` |
| Run type checking | `.agents/skills/typecheck/SKILL.md` |
| Verify a change (lint, types, build, serve) | `.agents/skills/verify/SKILL.md` |
| Upgrade the Effect UI snapshot | `.agents/skills/upgrade-effect-ui/SKILL.md` |

These skills are the canonical workflow bodies for every agent. Claude Code's
entry points under `.claude/` delegate to them; `CLAUDE.md` maps the commands.

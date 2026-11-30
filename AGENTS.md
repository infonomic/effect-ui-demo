# AGENTS.md

The shared repository guide for every coding agent. `CLAUDE.md` imports this
file, so Claude Code and agents that read `AGENTS.md` see the same facts. Put
repository rules here; keep only Claude-specific details in `CLAUDE.md`.

## What This Is

A small example website built with [Effect](https://effect.website) and
[Effect UI](https://ui.effect.website) (`@effect/ui`, `@effect/ui-kit`): an app
bar, a home page (hero with two calls to action, an About section), a `/kit`
page of component demos in panels, and a footer. The Effect UI Router serves
both pages. The headless `@effect/ui-kit` components are styled
by [`@infonomic/uikit`](https://www.npmjs.com/package/@infonomic/uikit)'s
framework-neutral CSS and class helpers; no React is bundled. Vite
serves it in development and bundles it for production; `tsc` only type
checks.

Effect UI is experimental and in public preview. Its packages are not on npm;
they are installed from pkg.pr.new snapshots pinned by commit SHA.

## Repo Map

A single pnpm package. pnpm 12 (pinned by `packageManager`), TypeScript 7,
Effect 4. Node 22.12 or later, excluding the odd-numbered 23 and 25 lines
(`engines` in `package.json`; Vitest sets the floor). Development is on
Node 26, and 22 and 24 have not been run here.

| Path | What it is |
|---|---|
| `src/main.ts` | Browser entry: mounts `Site` with the route and provides `BrowserRouter.layer`. |
| `src/routes.ts` | `AppRoute`: `/`, `/kit` and the `/*` catch-all. Build URLs with `AppRoute.print`. |
| `src/site.ts` | Root component: holds the route and `#hash` (for the nav highlight), and picks the page. |
| `src/pages/home-page.ts` | The page at `/`: hero and About. |
| `src/pages/kit/kit-page.ts` | The page at `/kit`: a grid of demo panels (`demo-panel.ts`, a uikit Card), packed as masonry by the `lay-out-masonry.ts` mount. |
| `src/pages/kit/demos/` | One demo per file: a stateful component that holds the demo's state, or a view function for static markup. Each draws its component with the adapter from `src/components/ui/`. |
| `src/services/` | Platform services with their browser Layers: `color-theme.ts` (`ColorTheme`: the `.dark` class, the saved choice, the OS setting) and `clipboard.ts` (`Clipboard`: writing text). |
| `src/components/` | Shared stateless view functions (`app-bar.ts` exports `AppBar`, and so on) and the nav's `links.ts`. |
| `src/components/ui/` | The site's component kit, one adapter per file: an `@effect/ui-kit` component drawn with `@infonomic/uikit` classes (`tabs.ts`, `select.ts`, `checkbox.ts`, ...), or uikit markup with no kit behaviour (`alert.ts`, `badge.ts`, `table.ts`, ...). The table on `/kit` lists them all. Also the uikit's icons (`intent-icon.ts`, `check-icon.ts`), `defined.ts` for passing optional options through, and `code-block.ts`: Prism-highlighted code in the Byline One Light and One Dark palettes, with a copy button. |
| `src/assets/` | Static assets bundled by Vite, such as the Effect logo used for the app bar branding. |
| `src/index.ts` | The original hello-world Effect program; not part of the site. |
| `src/style.css` | Imports the uikit's global CSS, then the site styles in `@layer components`. |
| `index.html` | Vite's entry page: the uikit layer order, the `.dark` theme script, and `/src/main.ts`. |
| `vite.config.ts` | The uikit layer-order PostCSS plugin, and Vitest's inlining of the uikit. |
| `tsconfig.json` | Type checking only (`noEmit`); Vite does the build. |

## Running Locally

```sh
pnpm install
pnpm dev            # http://localhost:5173
pnpm build          # bundles to dist/
pnpm preview        # serves dist/ on http://localhost:4173
```

## Commands

```sh
pnpm dev            pnpm build          pnpm preview        pnpm clean
pnpm typecheck      pnpm lint           pnpm lint:check
pnpm test           pnpm test:watch
pnpm deploy:preview pnpm deploy:prod
```

`pnpm lint` runs Biome with `--write` (safe fixes only, never `--unsafe`), so it
**modifies files**; `pnpm lint:check` is read-only. `pnpm test` runs Vitest
over `src/**/*.test.ts` in Node, with no browser and no config file.
Verification is lint, typecheck, tests, build, and serving the build (the
`verify` skill).

The deploy scripts run the Vercel CLI through `pnpm dlx`, so nothing is
installed. They upload the working folder as it is on disk, committed or not:
`deploy:preview` to a preview URL, `deploy:prod` to the live site. The name is
`deploy:prod` because `pnpm deploy` is pnpm's own command and never runs a
script. Only deploy when asked to.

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
- **Tests sit next to what they test**, one file per kind:
  `<name>.story.test.ts` for `update` logic, `<name>.scene.test.ts` for what
  the view shows, and `<name>.play.test.ts` for a mounted tree with fake
  Layers. Prefer a Story or a Scene; write few Plays.
- **Folder layout follows the Effect UI guide** ("Organizing an app" in
  `node_modules/@effect/ui/AGENTS.md`): shared view functions in
  `components/`, services with their Layers in `services/`, platform Layers
  provided only in the entry module.
- **Components are stateless adapters in `src/components/ui/`**, so any page
  can use them. An adapter is a view function, generic in the caller's
  message type: it takes controlled values (`open`, `value`) and the messages
  to send (`onRequestClose: () => Msg`, `onPick: (value) => Msg`), and owns
  the markup and the uikit classes. The caller holds the state. Rows such as
  items and tabs go in as data; content goes in as `View.Input`, or through a
  function for a panel only drawn while it shows. An adapter that wraps a kit
  component of the same name imports it with an alias
  (`Select as KitSelect`), except `Toaster`, which keeps the kit's
  `ToastProvider` name free for senders' `$.send(ToastProvider, ...)`. The
  `/kit` demos only hold state and lay out. An adapter's own buttons that the
  kit doesn't wire take `type="button"`, so they never submit a form: the
  kit's Toggle and Tooltip trigger set no type.

## Styling

- **Classes come from `@infonomic/uikit/classes/<name>`** (`buttonClasses`,
  `tabsClasses`, `modalClasses`, ...). Importing a helper also loads that
  component's stylesheet, so don't import `css/<name>.css` as well. Put the
  helper's whole string on each part; never hard-code the generated class
  names. Each part's classes and state attributes are in the uikit contract,
  `node_modules/@infonomic/uikit/dist/**/<name>.contract.d.ts`.
- **Every site rule sits in a named layer**: site styles in `components`,
  restyles of kit parts (via the plain `infonomic-*` hooks) and brand tokens in
  `overrides`. An unlayered rule outranks all of the kit's CSS.
- **Use the kit's tokens** (`--background`, `--foreground`, `--muted`,
  `--border-color`, `--primary`, ...), which switch with the theme.
- **Dark mode is a `.dark` class on `<html>`.** The script in `index.html`
  sets it before first paint, from the saved choice (`localStorage` key
  `theme`) or else the OS setting. After that the `ColorTheme` service owns
  it: the app bar toggle runs `ChooseTheme`, and `Site` mirrors the theme
  through the `theme` subscription. Keep the head script and the service
  reading the same key. Both also set a `.light` class, `color-scheme` and the
  `color-scheme` meta tag, as the Infonomic sites' switcher does, and the
  toggle draws both icons so CSS picks the right one from first paint.
- **Highlighted code** uses `prismjs` in manual mode (`prism-manual.ts` must be
  imported before `prismjs`): left automatic, Prism rewrites every
  `language-*` element in the page, and Effect UI's updates to that code stop
  showing. `tokenize` in
  `src/components/ui/code-block.ts` is pure, and `CodeBlock` renders the
  tokens with Prism's `token <type>` classes. Load another language by
  importing its component (`prismjs/components/prism-<lang>.js`) and declaring
  it in `src/types/prismjs-components.d.ts`. The Code panel shows real files
  through Vite `?raw` imports.
- **An adapter's CSS** goes in `src/components/ui/<name>.css`, imported by the
  adapter and wrapped in a named layer: rules that every use of the component
  needs, such as resetting a kit positioner's popover box.
- **A demo's own CSS** goes in `src/pages/kit/demos/<name>-demo.css`, imported
  by the demo and wrapped in a named layer: layout and sizing for that demo
  only.

## Things That Bite

- **`@effect/ui` and `@effect/ui-kit` move together.** Both must be on the
  same snapshot SHA, or each fails to resolve the other. Upgrade them with the
  `upgrade-effect-ui` skill. pnpm's unmet-peer warning for them is expected.
- **`strict` and `exactOptionalPropertyTypes` are required** by Effect UI;
  without the second, component types are inferred too widely.
- **`#dev` and `#hot` are `@effect/ui`'s private package imports.** Vite
  resolves them by condition: the development targets under `pnpm dev`, the
  production ones (`devOff.js`, `hotOff.js`) under `pnpm build`. Don't alias
  them.
- **The uikit layer order must reach the browser first.** Keep both the inline
  `@layer` statement in `index.html` and the PostCSS plugin in
  `vite.config.ts`; a layer's rank is fixed where its name first appears.
- **Vitest must inline `@infonomic/uikit`** (`test.server.deps.inline`): its
  `classes/*` entries import `.css`, which Node can't load.
- **`npx` is blocked here** by `devEngines` (pnpm only). Use `pnpm exec`.
- **Subscriptions read services, never globals.** The Effect UI guide requires
  a subscription's source to be a service or the clock, so it can be tested.
- **The nav highlight comes from the Router, not `hashchange`.** The Router
  intercepts `/#about` links and writes the hash with `pushState`, which fires
  no `hashchange`; `Router.subscription` passes the location's `hash` instead.
- **A Scene of a parent doesn't draw its child components' views.** Test a
  page or demo with its own Scene, not through `Site`.

## Where to Look

| Question | Read |
|---|---|
| How do I write an Effect UI component, command, subscription, or test? | `node_modules/@effect/ui/AGENTS.md` (matches the installed snapshot) |
| Which kit components exist, and what parts does one have? | `node_modules/@effect/ui-kit/README.md`, then `node_modules/@effect/ui-kit/src/<Name>.ts` |
| Which uikit classes style a part, and what state does it read? | `node_modules/@infonomic/uikit/README.md` ("Using the kit with other frameworks"), then the component's `*.contract.d.ts` |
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

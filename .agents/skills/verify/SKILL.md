---
name: verify
description: Use when asked to verify, check, or test a change in this repository, or before reporting a change as complete. Runs lint, typecheck, the tests, and the production build, then serves the build and checks it loads. Accepts "quick" to skip the serve check.
---

# Verifying a change

A change is verified by the checks below, in order; stop at the first failure
and report it.

## 1. Static checks

```sh
pnpm lint:check
pnpm typecheck
pnpm test
```

`pnpm test` runs the Story and Scene tests with Vitest. A Story or Scene
fails at the end if a Command is still pending or an event wasn't
acknowledged, so a failure there can come from a step the test forgot, not
only a wrong value.

## 2. Production build

```sh
pnpm build
```

Vite bundles to `dist/` and prints each output file with its gzip size. The JS
bundle is about 216 kB (76 kB gzip); a large jump usually means a new import
pulled in more of `effect` than intended. Vite does not type check, so step 1
must pass first. If the argument was `quick`, stop here.

## 3. Serve the Build

Start `pnpm preview --port 4180 --strictPort` in the background (any free
port), then check that `/` returns 200 and that the JS and CSS files under
`/assets/` that `dist/index.html` references return 200. Then stop the server.

When the change affects behaviour in the page and a browser is available, open
the preview, exercise the change, and read the console for errors. For a quick
look during development, `pnpm dev` serves the source with hot reload on
port 5173.

## Report

List each check that ran with its real result. Never report a check that was
not run, and never describe a skipped check as passing.

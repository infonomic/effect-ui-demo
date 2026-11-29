---
name: verify
description: Use when asked to verify, check, or test a change in this repository, or before reporting a change as complete. Runs lint, typecheck, and the build, then serves the build and checks it loads. Accepts "quick" to skip the serve check.
---

# Verifying a change

There are no automated tests yet. A change is verified by the checks below, in
order; stop at the first failure and report it.

## 1. Static checks

```sh
pnpm lint:check
pnpm typecheck
```

## 2. Build

```sh
pnpm build
```

`scripts/build.ts` compiles `src/` to `build/` with `tsc -p tsconfig.build.json`,
then writes the import map into `build/index.html`. It prints the number of
mapped specifiers and modules; a sudden drop in either means a module was not
resolved. If the argument was `quick`, stop here.

## 3. Serve the Build

Start `PORT=5180 pnpm start` in the background (any free port), then check:

| Request | Expect |
|---|---|
| `/` | 200, HTML containing `<script type="importmap">` |
| `/main.js` | 200 |
| the `effect` URL from the import map | 200 |
| an unknown path | 404 |

Then stop the server.

When the change affects behaviour in the page and a browser is available, open
the page, exercise the change, and read the console for errors. A blank page
with a console error naming a bare specifier means the import map is missing
an entry. To check rendered HTML without a browser, render the root component
with `HtmlServer.renderToHtml(Site, {})` from `@effect/ui/html` in a throwaway
script run with `node`.

## Report

List each check that ran with its real result. Never report a check that was
not run, and never describe a skipped check as passing.

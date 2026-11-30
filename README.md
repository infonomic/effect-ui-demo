# Effect UI demo

An example website built with [Effect](https://effect.website) and
[Effect UI](https://ui.effect.website), styled with
[`@infonomic/uikit`](https://www.npmjs.com/package/@infonomic/uikit).

**Live demo:** <https://an-effect-ui-demo.vercel.app/>

![The home page hero: the headline "Build interfaces as Effect programs" above four cards, View, Message, Update and Model, joined in a loop](public/og.png)

Made by [Infonomic](https://infonomic.io).

> **An independent demo.** This project is not affiliated with or endorsed by
> Effect. Effect UI, the Effect name and the Effect logo belong to the Effect
> team, and the credit for the library is theirs. If anything here is useful
> to them, they are welcome to it.

## What it shows

- **A hero that runs its own update loop.** Pressing a button on the home page
  sends a message; the four cards show that message, the handler that ran, the
  Model it produced and the view redrawn from it, as it happens.
- **A kit page.** About twenty panels of headless `@effect/ui-kit` components
  (buttons, tabs, accordion, modal, table and more), drawn with the
  framework-neutral classes from `@infonomic/uikit`. No React is bundled.
- **The usual site parts**, each written as Effect UI code: routing with the
  Effect UI Router, a light and dark theme behind a service, clipboard access
  through a Command, and Prism-highlighted code blocks.
- **Tests at two levels**: Story tests for `update` logic and Scene tests for
  what a view shows, with no browser needed.

## Running it

You need Node 22.12 or later and pnpm 12 (the pnpm version is pinned in
`package.json`). The site is developed on Node 26; Node 22 and 24 are within
the ranges the build tools declare, but are not tested here.

```sh
pnpm install
pnpm dev        # http://localhost:5173
```

Other commands:

| Command | Does |
|---|---|
| `pnpm build` | Bundles the site to `dist/` |
| `pnpm preview` | Serves `dist/` on http://localhost:4173 |
| `pnpm test` | Runs the Vitest suite |
| `pnpm typecheck` | Type checks with `tsc`, no emit |
| `pnpm lint` | Runs Biome and applies safe fixes |
| `pnpm lint:check` | Runs Biome without changing files |

## A note on Effect UI

Effect UI is experimental and in public preview. Its packages are not on npm
yet: `@effect/ui` and `@effect/ui-kit` are installed from
[pkg.pr.new](https://pkg.pr.new) snapshots pinned by commit SHA, and the two
must stay on the same snapshot. Expect the API to change.

## Finding your way around

| Path | What it is |
|---|---|
| `src/main.ts` | Browser entry: mounts the site and provides the platform Layers |
| `src/site.ts` | Root component: holds the route and picks the page |
| `src/pages/home-page.ts` | The home page and its update loop |
| `src/components/message-loop.ts` | The four live cards in the hero |
| `src/pages/kit/` | The kit page and one file per demo |
| `src/components/ui/` | Effect kit components drawn with uikit classes |
| `src/services/` | Platform services (colour theme, clipboard) |

[`AGENTS.md`](AGENTS.md) has the full map, the conventions, and the things
that have bitten us. It is written for coding agents but reads fine for
people.

## Deploying

The site is static. Any host that serves `dist/` works, as long as unknown
paths fall back to `index.html` so that `/kit` loads directly. `vercel.json`
sets that up for Vercel.

With the Vercel CLI there is nothing to install: `pnpm deploy:preview` uploads
the working folder and returns a preview URL, and `pnpm deploy:prod` publishes
it to the production domain. The first run logs you in and links the project.

The link preview tags need an absolute URL. On Vercel the build uses the
project's production domain; elsewhere, set `SITE_URL` when building:

```sh
SITE_URL=https://example.com pnpm build
```

## Licence

[MIT](LICENSE) for the code in this repository. The Effect name and logo are
not covered by it: they belong to their owners and appear here only to say
what the demo is built with.

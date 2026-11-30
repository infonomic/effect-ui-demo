---
name: effect-ui
description: Reference for writing Effect UI code in this repository — components, Model/update/view, Commands, Subscriptions, Query, headless @effect/ui-kit components, slots, keep-alive children, testing with Story/Scene/Play. Use before writing or reviewing any code that imports @effect/ui or @effect/ui-kit.
---

# Effect UI reference

Effect UI ships its own agent guide inside the installed package, matching the
installed snapshot exactly:

- `node_modules/@effect/ui/AGENTS.md` — the guide and worked examples. Read the
  sections relevant to the task in full before writing code. `grep -n "^#"`
  lists them.
- `node_modules/@effect/ui-kit/README.md` — the list of kit components and what
  each owns. Each component's JSDoc in `node_modules/@effect/ui-kit/src/<Name>.ts`
  has its anatomy (parts), data attributes, keyboard behaviour, and a runnable
  example.
- `node_modules/@effect/ui/ai-docs/src/` — the executable examples the guide is
  generated from.

Prefer these over memory or web results: the API is experimental and changes
between snapshots. Use the installed `.d.ts` files to settle a signature.

Rules that have bitten this project:

- Update handlers get the message fields as the second argument:
  `SelectedSection: ($, { section }) => $.evolve({ section })`.
- `Button` with `onPress` throws if the element also has `.on("click", …)`.
- Two `NavigationLinks` (or any two children of one component) under one parent
  each need a `key`.
- `HtmlSubscription.onWindow` covers only `focus` and `blur`. For other window
  events, use `Subscription.make` over a Stream from a service, never a captured
  global.
- Route and `#hash` changes come from `Router.subscription(AppRoute, held,
  (route, location) => …)`; `location.hash` is the hash. Don't listen for
  `hashchange`: the Router writes in-page hashes with `pushState`.
- A Scene of a parent doesn't draw its child components' views: test each
  page or demo with its own Scene.
- Test a subscription in a Story or Scene by its key: `s.subscriptions` lists
  the active keys, and `s.subscription(key, message)` delivers a message as
  if the stream emitted it. Nothing runs, so no Layer is needed. Testing
  `@effect/ui-kit` parts is the kit's job: assert on the attributes and text a
  part leaves in the view, not on its keyboard handling.
- Platform Layers (such as `LocationHash.browser`) are provided in the entry
  module, `src/main.ts`; domain Layers go on the component with
  `Component.provide`.

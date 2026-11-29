---
name: upgrade-effect-ui
description: Use when asked to upgrade, update, or bump Effect UI (@effect/ui, @effect/ui-kit) to a newer snapshot, or to check whether a newer snapshot is available. Accepts an optional target commit SHA.
---

# Upgrading the Effect UI snapshot

`@effect/ui` and `@effect/ui-kit` are not on npm yet. They are installed from
pkg.pr.new snapshots, one per commit to Effect-TS/ui, pinned by short SHA in
`package.json`. Both packages must use the **same SHA**: each resolves the
other as a peer, and a mixed pair fails to resolve.

## Steps

1. **Find the versions.** Read the current SHA from the `@effect/ui` URL in
   `package.json`. If no target was given, use the head of `main`:
   `gh api repos/Effect-TS/ui/commits/main --jq '.sha[0:7]'`. Stop if they are
   equal.
2. **Read what changed** between the two SHAs:
   `gh api repos/Effect-TS/ui/compare/<old>...<new> --jq '.commits[].commit.message'`,
   and the `.changeset/` entries in that range. List for the user: renamed or
   removed APIs, changed option shapes, new `tsconfig` requirements, and changes
   to the `#dev` / `#hot` package imports (which Vite resolves by condition).
3. **Update both packages together** to the target SHA:

   ```sh
   pnpm add @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@<sha> \
     @effect/ui-kit@https://pkg.pr.new/Effect-TS/ui/@effect/ui-kit@<sha>
   ```

   pnpm warns about unmet `@effect/*` peers; that is expected for URL installs.
   Also check the `effect` peer range in `node_modules/@effect/ui/package.json`
   and bump `effect` if it moved.
4. **Re-read the guide.** `node_modules/@effect/ui/AGENTS.md` matches the
   installed version. Diff it against the old one if the release notes mention
   API changes.
5. **Verify** by following the `verify` skill, including the serve check.
6. **Commit** with the `git-commit` skill:
   `chore(deps): upgraded the effect ui snapshot to <sha>`.

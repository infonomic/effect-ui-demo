// Prism, when it loads in a browser, highlights every `language-*` element on
// the page by itself, replacing their contents with its own nodes. Effect UI
// then patches text nodes that are no longer in the page, and a code block
// stops updating. This site only calls `Prism.tokenize`, so turn the automatic
// pass off. Prism reads `manual` from a global `Prism` as it loads, so this
// module must be imported before `prismjs`.
const scope = globalThis as { Prism?: { manual?: boolean } }
scope.Prism = { ...scope.Prism, manual: true }

import { infonomicLayerOrder } from '@infonomic/uikit/css-layers'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Puts the @infonomic/uikit layer order at the top of every stylesheet, so the
  // kit's layers rank the same in the dev server and the production bundle.
  css: { postcss: { plugins: [infonomicLayerOrder()] } },
  test: {
    // The kit's classes/* entries import their stylesheets. Node can't load a
    // .css file, so Vitest has to transform the package instead of externalising it.
    server: { deps: { inline: ['@infonomic/uikit'] } },
  },
})

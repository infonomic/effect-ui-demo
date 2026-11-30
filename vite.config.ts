import { infonomicLayerOrder } from '@infonomic/uikit/css-layers'
import { defineConfig } from 'vitest/config'

// Where the site is served from, with no trailing slash, for the absolute URLs
// in index.html's link-preview tags. Set SITE_URL to choose it; on Vercel it
// falls back to the project's production domain. Empty elsewhere, which leaves
// the URLs relative.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (
  process.env.SITE_URL ?? (vercelDomain === undefined ? '' : `https://${vercelDomain}`)
).replace(/\/$/, '')

export default defineConfig({
  plugins: [
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
  ],
  // Puts the @infonomic/uikit layer order at the top of every stylesheet, so the
  // kit's layers rank the same in the dev server and the production bundle.
  css: { postcss: { plugins: [infonomicLayerOrder()] } },
  test: {
    // The kit's classes/* entries import their stylesheets. Node can't load a
    // .css file, so Vitest has to transform the package instead of externalising it.
    server: { deps: { inline: ['@infonomic/uikit'] } },
  },
})

import { Effect } from 'effect'
import { Component, Mount } from '@effect/ui'

/**
 * Packs the demo grid into a masonry layout. CSS can't do this yet without
 * `display: grid-lanes`, so the grid gets small rows (see `.demo-grid[data-masonry]`
 * in style.css), and each panel spans as many as its height needs. A
 * ResizeObserver re-measures a panel whenever it changes size (an accordion
 * opening, a toast stacking, a narrower viewport), and a MutationObserver picks
 * up panels added later.
 */
export const LayOutMasonry = Mount.make('LayOutMasonry', {}, (grid: HTMLElement) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const span = (panel: HTMLElement) => {
        const style = getComputedStyle(grid)
        const row = Number.parseFloat(style.gridAutoRows)
        const gap = Number.parseFloat(getComputedStyle(panel).marginBottom) || 0
        if (!(row > 0)) return
        const rows = Math.ceil((panel.getBoundingClientRect().height + gap) / row)
        panel.style.gridRowEnd = `span ${rows}`
      }
      const resize = new ResizeObserver((entries) => {
        for (const entry of entries) span(entry.target as HTMLElement)
      })
      const watch = () => {
        resize.disconnect()
        for (const panel of grid.children) resize.observe(panel)
      }
      const added = new MutationObserver(watch)
      grid.dataset.masonry = ''
      watch()
      added.observe(grid, { childList: true })
      return { resize, added }
    }),
    ({ resize, added }) =>
      Effect.sync(() => {
        resize.disconnect()
        added.disconnect()
        delete grid.dataset.masonry
      })
  ).pipe(Effect.andThen(Effect.never), Effect.as(Component.noop))
)

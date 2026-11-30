import { Context, Effect, Layer, Queue, Schema, Stream } from 'effect'

export const Theme = Schema.Literals(['light', 'dark'])
export type Theme = typeof Theme.Type

/** Where the reader's choice is kept. index.html reads the same key before first paint. */
export const THEME_STORAGE_KEY = 'theme'

const isTheme = Schema.is(Theme)

/**
 * The page's colour theme. The uikit switches themes with a `.dark` class on
 * `<html>`. Until the reader chooses, the theme follows the OS setting; a
 * choice is remembered across visits. As the Infonomic sites' switcher does,
 * it also sets a `.light` class and `color-scheme`, so the browser's own
 * scrollbars and form controls match.
 */
export class ColorTheme extends Context.Service<
  ColorTheme,
  {
    /** The current theme, then each change: the reader's choice, or the OS setting's. */
    readonly changes: Stream.Stream<Theme>
    /** Applies a theme and remembers it. */
    readonly choose: (theme: Theme) => Effect.Effect<void>
  }
>()('effect-ui-demo/ColorTheme') {
  static readonly browser = Layer.effect(
    ColorTheme,
    Effect.gen(function* () {
      const listeners = new Set<(theme: Theme) => void>()
      const media = window.matchMedia('(prefers-color-scheme: dark)')

      // Storage can be unavailable (a private window, blocked site data).
      const stored = (): Theme | null => {
        try {
          const value = localStorage.getItem(THEME_STORAGE_KEY)
          return isTheme(value) ? value : null
        } catch {
          return null
        }
      }
      const current = (): Theme => stored() ?? (media.matches ? 'dark' : 'light')
      const apply = (theme: Theme) => {
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark')
        root.classList.toggle('light', theme === 'light')
        root.style.colorScheme = theme
        document
          .querySelector('meta[name="color-scheme"]')
          ?.setAttribute('content', theme === 'dark' ? 'dark light' : 'light dark')
        for (const listener of listeners) listener(theme)
      }

      // While the reader hasn't chosen, follow the OS setting.
      const followSystem = () => {
        if (stored() === null) apply(current())
      }
      yield* Effect.acquireRelease(
        Effect.sync(() => media.addEventListener('change', followSystem)),
        () => Effect.sync(() => media.removeEventListener('change', followSystem))
      )

      return {
        changes: Stream.callback<Theme>((queue) =>
          Effect.acquireRelease(
            Effect.sync(() => {
              const listener = (theme: Theme) => {
                Queue.offerUnsafe(queue, theme)
              }
              Queue.offerUnsafe(queue, current())
              listeners.add(listener)
              return listener
            }),
            (listener) => Effect.sync(() => listeners.delete(listener))
          )
        ),
        choose: (theme) =>
          Effect.sync(() => {
            try {
              localStorage.setItem(THEME_STORAGE_KEY, theme)
            } catch {
              // Not remembered, but still applied for this visit.
            }
            apply(theme)
          }),
      }
    })
  )
}

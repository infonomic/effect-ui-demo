import type { Html } from '@effect/ui/html'

const CHECK =
  'M11.4669 3.72684C11.7558 3.91574 11.8369 4.30308 11.648 4.59198L7.39799 11.092C7.29783 11.2452 7.13556 11.3467 6.95402 11.3699C6.77247 11.3931 6.58989 11.3355 6.45446 11.2124L3.70446 8.71241C3.44905 8.48022 3.43023 8.08494 3.66242 7.82953C3.89461 7.57412 4.28989 7.55529 4.5453 7.78749L6.75292 9.79441L10.6018 3.90792C10.7907 3.61902 11.178 3.53795 11.4669 3.72684Z'

/**
 * The uikit's check mark (its React `CheckIcon`, drawn with `h.svg`).
 * `className` takes the part's class.
 */
export const CheckIcon = <M>(h: Html.H<M>, className: string) =>
  h.svg
    .class(className)
    .attr('viewBox', '0 0 15 15')
    .attr('aria-hidden', 'true')
    .children(
      h.path
        .attr('d', CHECK)
        .attr('fill', 'currentColor')
        .attr('fill-rule', 'evenodd')
        .attr('clip-rule', 'evenodd')
    )

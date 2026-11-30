import type { Html } from '@effect/ui/html'
import { Toggle } from '@effect/ui-kit'

import { type ChipClassOptions, chipClasses } from '@infonomic/uikit/classes/chip'

export interface ChipOptions<Msg> {
  readonly label: string
  /** Whether the chip is selected: filled, with a check. The caller owns it. */
  readonly selected: boolean
  readonly intent?: ChipClassOptions['intent']
  /** `sm` when left out. */
  readonly size?: ChipClassOptions['size']
  /** The message for a press that asks for `selected`. */
  readonly onToggle: (selected: boolean) => Msg
}

const Check = <Msg>(h: Html.H<Msg>) =>
  h.span
    .class(chipClasses.iconWrapper)
    .children(
      h.svg
        .class(chipClasses.icon)
        .attr('viewBox', '0 0 24 24')
        .attr('fill', 'none')
        .attr('stroke', 'currentColor')
        .attr('stroke-width', '2.5')
        .attr('aria-hidden', 'true')
        .children(h.path.attr('d', 'M5 12.5l4.5 4.5L19 7.5'))
    )

/**
 * A filter chip: the @effect/ui-kit Toggle (a button with `aria-pressed`)
 * drawn with @infonomic/uikit's chip classes. A selected chip is filled, with
 * a check, as in the uikit's React Chip. Returns the builder, so the caller
 * can key it in a row.
 */
export const Chip = <Msg>(h: Html.H<Msg>, options: ChipOptions<Msg>) =>
  Toggle(h, {
    props: { pressed: options.selected },
    onToggle: ({ pressed }) => options.onToggle(pressed),
  })
    // The kit Toggle sets no type, and a plain button in a form submits it.
    .attr('type', 'button')
    .class(
      chipClasses.root({
        intent: options.intent,
        size: options.size ?? 'sm',
        selected: options.selected,
      })
    )
    .children(
      options.selected ? Check(h) : null,
      h.span.class(chipClasses.label).children(options.label)
    )

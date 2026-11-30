import './tooltip.css'

import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { Tooltip as KitTooltip, TooltipProvider as KitTooltipProvider } from '@effect/ui-kit'

import { tooltipClasses } from '@infonomic/uikit/classes/tooltip'

import { defined } from './defined.ts'

// The uikit's arrow: three paths, the fill and two borders, as in its React Tooltip.
const arrowPaths = [
  {
    className: tooltipClasses.arrowFill,
    d: 'M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z',
  },
  {
    className: tooltipClasses.arrowOuterStroke,
    d: 'M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z',
  },
  {
    className: tooltipClasses.arrowInnerStroke,
    d: 'M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z',
  },
] as const

/** The trigger button: its classes, an accessible name, and its content. */
export interface TooltipTrigger<Msg> {
  /** The button's classes, such as a uikit `buttonClasses(...)` string. */
  readonly className: string
  /** The button's accessible name, for an icon or a glyph. */
  readonly label?: string
  readonly content: View.Input<Msg>
}

export interface TooltipOptions<Msg> {
  readonly key?: string
  /** Whether the tooltip shows. The caller owns it. */
  readonly open: boolean
  /** The tooltip's text. */
  readonly text: string
  /** The side of the trigger it shows on: `top` when left out. */
  readonly side?: 'top' | 'bottom' | 'left' | 'right'
  /** The gap between the trigger and the tooltip, in pixels: 10 when left out. */
  readonly sideOffset?: number
  readonly onRequestOpen: () => Msg
  readonly onRequestClose: () => Msg
  /** The button the tooltip describes. */
  readonly trigger: TooltipTrigger<Msg>
}

/**
 * An @effect/ui-kit Tooltip drawn with @infonomic/uikit's tooltip classes and
 * arrow. The kit owns the hover and focus delays, placement and dismissal.
 * Put a row of them in a `TooltipProvider`, so the next one opens at once.
 */
export const Tooltip = <Msg>(h: Html.H<Msg>, options: TooltipOptions<Msg>) =>
  KitTooltip(h, {
    ...defined({ key: options.key }),
    props: {
      open: options.open,
      sideOffset: options.sideOffset ?? 10,
      ...defined({ side: options.side }),
    },
    onEmit: {
      RequestedOpen: () => options.onRequestOpen(),
      RequestedClose: () => options.onRequestClose(),
    },
    view: (tooltip) =>
      h.span.children(
        tooltip
          .trigger(
            h.button
              .attr('type', 'button')
              .class(options.trigger.className)
              .attr('aria-label', options.trigger.label)
          )
          .children(options.trigger.content),
        tooltip.positioner(h.div.class('tooltip-positioner')).children(
          tooltip.popup(h.div.class(tooltipClasses.root)).children(
            tooltip.arrow(h.div.class(tooltipClasses.arrow)).children(
              h.svg
                .attr('width', '15')
                .attr('height', '8')
                .attr('viewBox', '0 0 20 10')
                .attr('fill', 'none')
                .attr('aria-hidden', 'true')
                .children(arrowPaths.map((path) => h.path.class(path.className).attr('d', path.d)))
            ),
            options.text
          )
        )
      ),
  })

export interface TooltipProviderOptions<Msg, C extends View.Children<Msg>> {
  readonly key?: string
  /**
   * How long after one tooltip closes the next still opens without its
   * delay, in milliseconds. The kit's default when left out.
   */
  readonly timeout?: number
  readonly children: C
}

/** An @effect/ui-kit TooltipProvider: once one tooltip in it opens, the next opens at once. */
export const TooltipProvider = <Msg, C extends View.Children<Msg>>(
  h: Html.H<Msg>,
  options: TooltipProviderOptions<Msg, C>
) =>
  KitTooltipProvider(h, {
    ...defined({ key: options.key }),
    props: defined({ timeout: options.timeout }),
    view: () => h.div.children(options.children),
  })

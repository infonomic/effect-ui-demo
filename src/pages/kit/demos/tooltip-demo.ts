import './tooltip-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Tooltip, TooltipProvider } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { tooltipClasses } from '@infonomic/uikit/classes/tooltip'

import { DemoPanel } from '../demo-panel.ts'

const tools = [
  { id: 'bold', label: 'Bold', glyph: 'B', side: 'top' },
  { id: 'italic', label: 'Italic', glyph: 'I', side: 'bottom' },
  { id: 'underline', label: 'Underline', glyph: 'U', side: 'right' },
] as const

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

export const TooltipDemoModel = Schema.Struct({ open: Schema.NullOr(Schema.String) })
export type TooltipDemoModel = typeof TooltipDemoModel.Type

export const TooltipDemoMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: { id: Schema.String },
  RequestedCloseTooltip: { id: Schema.String },
})
export type TooltipDemoMessage = typeof TooltipDemoMessage.Type

export const TooltipDemo = Html.component({
  name: 'TooltipDemo',
  model: TooltipDemoModel,
  message: TooltipDemoMessage,
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenTooltip: ($, { id }) => $.evolve({ open: id }),
    // Another tooltip of the group may have opened since: only close this one.
    RequestedCloseTooltip: ($, { id }) =>
      $.model.open === id ? $.evolve({ open: null }) : $.model,
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'tooltip',
      title: 'Tooltip',
      description:
        'Hover or focus a button. Inside a TooltipProvider, the next tooltip opens without a delay.',
      children: [
        TooltipProvider(h, {
          props: {},
          view: () =>
            h.div.class('demo-row').children(
              tools.map((tool) =>
                Tooltip(h, {
                  key: tool.id,
                  props: { open: model.open === tool.id, side: tool.side, sideOffset: 10 },
                  onEmit: {
                    RequestedOpen: () => TooltipDemoMessage.RequestedOpenTooltip({ id: tool.id }),
                    RequestedClose: () => TooltipDemoMessage.RequestedCloseTooltip({ id: tool.id }),
                  },
                  view: (tooltip) =>
                    h.span.children(
                      tooltip
                        .trigger(
                          h.button
                            .class(
                              `${buttonClasses({ variant: 'outlined', size: 'sm', shape: 'square' })} tool-button`
                            )
                            .attr('aria-label', tool.label)
                        )
                        .children(tool.glyph),
                      tooltip.positioner(h.div.class('tooltip-positioner')).children(
                        tooltip.popup(h.div.class(tooltipClasses.root)).children(
                          tooltip.arrow(h.div.class(tooltipClasses.arrow)).children(
                            h.svg
                              .attr('width', '15')
                              .attr('height', '8')
                              .attr('viewBox', '0 0 20 10')
                              .attr('fill', 'none')
                              .attr('aria-hidden', 'true')
                              .children(
                                arrowPaths.map((path) =>
                                  h.path.class(path.className).attr('d', path.d)
                                )
                              )
                          ),
                          tool.label
                        )
                      )
                    ),
                })
              )
            ),
        }),
      ],
    }),
})

import './tooltip-demo.css'

import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { buttonClasses } from '@infonomic/uikit/classes/button'

import { Tooltip, TooltipProvider } from '../../../components/ui/tooltip.ts'
import { DemoPanel } from '../demo-panel.ts'

const tools = [
  { id: 'bold', label: 'Bold', glyph: 'B', side: 'top' },
  { id: 'italic', label: 'Italic', glyph: 'I', side: 'bottom' },
  { id: 'underline', label: 'Underline', glyph: 'U', side: 'right' },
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
          children: [
            h.div.class('demo-row').children(
              tools.map((tool) =>
                Tooltip(h, {
                  key: tool.id,
                  open: model.open === tool.id,
                  text: tool.label,
                  side: tool.side,
                  onRequestOpen: () => TooltipDemoMessage.RequestedOpenTooltip({ id: tool.id }),
                  onRequestClose: () => TooltipDemoMessage.RequestedCloseTooltip({ id: tool.id }),
                  trigger: {
                    className: `${buttonClasses({ variant: 'outlined', size: 'sm', shape: 'square' })} tool-button`,
                    label: tool.label,
                    content: tool.glyph,
                  },
                })
              )
            ),
          ],
        }),
      ],
    }),
})

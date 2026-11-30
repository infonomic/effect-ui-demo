import type { Html } from '@effect/ui/html'

import type { ButtonClassOptions } from '@infonomic/uikit/classes/button'

import { Button } from '../../../components/ui/button.ts'
import { DemoPanel } from '../demo-panel.ts'

const variants = ['filled', 'filled-weak', 'outlined', 'gradient', 'text'] as const
const intents = [
  'primary',
  'secondary',
  'noeffect',
  'success',
  'info',
  'warning',
  'danger',
] as const
const sizes = ['sm', 'md', 'lg'] as const

const row = <M>(h: Html.H<M>, label: string, buttons: ReadonlyArray<ButtonClassOptions>) =>
  h.div
    .class('demo-row')
    .attr('role', 'group')
    .attr('aria-label', label)
    .children(
      buttons.map((choices) =>
        Button(h, choices)
          .key(`${choices.variant ?? ''}-${choices.intent ?? ''}-${choices.size ?? ''}`)
          .children(choices.variant ?? choices.intent ?? choices.size ?? 'Button')
      )
    )

/** Every button variant, intent and size: the Effect kit Button, uikit classes. */
export const ButtonDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'button',
    span: 'wide',
    title: 'Button',
    description: 'Variants, intents and sizes from buttonClasses, on the Effect kit Button.',
    children: [
      row(
        h,
        'Variants',
        variants.map((variant) => ({ variant, size: 'sm' }) as const)
      ),
      row(
        h,
        'Intents',
        intents.map((intent) => ({ intent, size: 'sm' }) as const)
      ),
      row(
        h,
        'Sizes',
        sizes.map((size) => ({ size, variant: 'outlined' }) as const)
      ),
      h.div
        .class('demo-row')
        .children(Button(h, { disabled: true, size: 'sm' }).children('Disabled')),
    ],
  })

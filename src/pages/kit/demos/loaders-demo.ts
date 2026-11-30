import './loaders-demo.css'

import type { Html } from '@effect/ui/html'

import { loaderEllipsisClasses, loaderEllipsisVariables } from '@infonomic/uikit/classes/ellipses'
import { loaderRingClasses, loaderRingVariables } from '@infonomic/uikit/classes/ring'
import { shimmerClasses } from '@infonomic/uikit/classes/shimmer'
import { loaderSpinnerClasses, loaderSpinnerVariables } from '@infonomic/uikit/classes/spinner'

import { DemoPanel } from '../demo-panel.ts'

/** Inline style text from a loader's `<name>Variables` result. */
const styleOf = (variables: Record<string, string>) =>
  Object.entries(variables)
    .map(([name, value]) => `${name}:${value}`)
    .join(';')

const times = (count: number) => Array.from({ length: count }, (_, index) => index)

const Loader = <M>(h: Html.H<M>, label: string) =>
  h.div.attr('role', 'status').attr('aria-label', label)

/** The three loaders, sized and coloured by their CSS variables, and a shimmer. */
export const LoadersDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'loaders',
    title: 'Loaders',
    description:
      'Ring, ellipsis and spinner, sized and coloured by inline variables; then a shimmer.',
    children: [
      h.div.class('demo-row demo-loaders').children(
        Loader(h, 'Loading (ring)')
          .class(loaderRingClasses.root)
          .attr('style', styleOf(loaderRingVariables({ size: 32, color: 'var(--primary)' })))
          .children(times(4).map((index) => h.div.key(String(index)).class(loaderRingClasses.arc))),
        Loader(h, 'Loading (ellipsis)')
          .class(loaderEllipsisClasses.root)
          .attr('style', styleOf(loaderEllipsisVariables({ size: 40, color: 'var(--foreground)' })))
          .children(
            times(4).map((index) => h.div.key(String(index)).class(loaderEllipsisClasses.dot))
          ),
        Loader(h, 'Loading (spinner)')
          .class(loaderSpinnerClasses.root)
          .attr('style', styleOf(loaderSpinnerVariables({ size: 28, color: 'var(--muted)' })))
          .children(
            times(12).map((index) =>
              h.div
                .key(String(index))
                .class(loaderSpinnerClasses.blade)
                .children(h.div.class(loaderSpinnerClasses.bladeInner))
            )
          )
      ),
      h.div
        .class('demo-shimmer')
        .attr('aria-hidden', 'true')
        .children(
          h.div
            .class(shimmerClasses.root({ variant: 'circular' }))
            .attr('style', 'width:40px;height:40px'),
          h.div
            .class(shimmerClasses.container)
            .attr('style', 'width:100%')
            .children(
              h.div
                .class(shimmerClasses.root({ variant: 'text' }))
                .attr('style', 'width:100%;margin-bottom:0.5rem'),
              h.div.class(shimmerClasses.root({ variant: 'text' })).attr('style', 'width:75%')
            )
        ),
    ],
  })

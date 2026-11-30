import './loaders-demo.css'

import type { Html } from '@effect/ui/html'

import { LoaderEllipsis, LoaderRing, LoaderSpinner } from '../../../components/ui/loaders.ts'
import { Shimmer, ShimmerGroup } from '../../../components/ui/shimmer.ts'
import { DemoPanel } from '../demo-panel.ts'

/** The three loaders, sized and coloured by their CSS variables, and a shimmer. */
export const LoadersDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'loaders',
    title: 'Loaders',
    description:
      'Ring, ellipsis and spinner, sized and coloured by inline variables; then a shimmer.',
    children: [
      h.div
        .class('demo-row demo-loaders')
        .children(
          LoaderRing(h, { label: 'Loading (ring)', size: 32, color: 'var(--primary)' }),
          LoaderEllipsis(h, { label: 'Loading (ellipsis)', size: 40, color: 'var(--foreground)' }),
          LoaderSpinner(h, { label: 'Loading (spinner)', size: 28, color: 'var(--muted)' })
        ),
      h.div
        .class('demo-shimmer')
        .attr('aria-hidden', 'true')
        .children(
          Shimmer(h, { variant: 'circular', width: '40px', height: '40px' }),
          ShimmerGroup(h, {
            children: [
              Shimmer(h, { variant: 'text', width: '100%' }).class('demo-shimmer-line'),
              Shimmer(h, { variant: 'text', width: '75%' }),
            ],
          })
        ),
    ],
  })

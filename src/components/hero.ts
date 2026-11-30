import type { Html } from '@effect/ui/html'

import { Button, ButtonLink } from './ui/button.ts'

const INSTALL = 'pnpm add effect @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@main'

export interface HeroOptions<M> {
  readonly installOpen: boolean
  readonly onToggleInstall: M
}

export const Hero = <M>(h: Html.H<M>, { installOpen, onToggleInstall }: HeroOptions<M>) =>
  h.section
    .class('hero')
    .attr('id', 'home')
    .children(
      h.h1.children('Build interfaces as Effect programs'),
      h.p
        .class('lede')
        .children(
          'Self-contained components, explicit state transitions, and side effects as values.'
        ),
      h.div.class('ctas').children(
        // Primary CTA: an action on this page, so it is a Button.
        Button(h, { size: 'lg', onPress: onToggleInstall })
          .attr('aria-expanded', String(installOpen))
          .attr('aria-controls', 'install')
          .children(installOpen ? 'Hide install command' : 'Get started'),
        // Secondary CTA: it goes somewhere, so it is a link styled as a button.
        ButtonLink(h, '#about', { size: 'lg', variant: 'outlined' }).children('Learn more')
      ),
      installOpen
        ? h.pre.class('install').attr('id', 'install').children(h.code.children(INSTALL))
        : null
    )

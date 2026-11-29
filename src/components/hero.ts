import type { Html } from '@effect/ui/html'
import { Button } from '@effect/ui-kit'

import { SiteMessage } from '../site.ts'

const INSTALL = 'pnpm add effect @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@main'

export const Hero = (h: Html.H<SiteMessage>, installOpen: boolean) =>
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
        // Primary CTA: an action on this page, so it is a kit Button.
        Button(h, { onPress: SiteMessage.ToggledInstall() })
          .class('btn btn-primary')
          .attr('aria-expanded', String(installOpen))
          .attr('aria-controls', 'install')
          .children(installOpen ? 'Hide install command' : 'Get started'),
        // Secondary CTA: it goes somewhere, so it is a link styled as a button.
        h.a.class('btn btn-secondary').attr('href', '#about').children('Learn more')
      ),
      installOpen
        ? h.pre.class('install').attr('id', 'install').children(h.code.children(INSTALL))
        : null
    )

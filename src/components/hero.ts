import type { Html } from '@effect/ui/html'

import { type LogEntry, MessageLoop } from './message-loop.ts'
import { Button, ButtonLink } from './ui/button.ts'

export const INSTALL = 'pnpm add effect @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@main'

export interface HeroOptions<M> {
  readonly installOpen: boolean
  readonly copied: boolean
  readonly log: ReadonlyArray<LogEntry>
  readonly onToggleInstall: M
  readonly onCopyInstall: M
}

/**
 * The home hero: the pitch and the calls to action, centred, and beneath them
 * the page's own update loop, running live as the buttons are pressed.
 */
export const Hero = <M>(h: Html.H<M>, options: HeroOptions<M>) =>
  h.section
    .class('hero')
    .attr('id', 'home')
    .children(
      h.div.class('hero-pitch').children(
        h.h1.children('Build interfaces as Effect programs'),
        h.p
          .class('lede')
          .children(
            'Every press is a message. Update works out the next Model, the view follows, and side effects run as Commands.'
          ),
        h.p.class('lede-hint').children('Press Get started to see it in action.'),
        h.div.class('ctas').children(
          // Primary CTA: an action on this page, so it is a Button.
          Button(h, { size: 'lg', onPress: options.onToggleInstall })
            .attr('aria-expanded', String(options.installOpen))
            .attr('aria-controls', 'install')
            .children(options.installOpen ? 'Hide install command' : 'Get started'),
          // Secondary CTA: it goes somewhere, so it is a link styled as a button.
          ButtonLink(h, '#about', { size: 'lg', variant: 'outlined' }).children('Learn more')
        ),
        h.div.class('install-slot').children(
          options.installOpen
            ? h.div
                .class('install')
                .attr('id', 'install')
                .children(
                  h.code.children(INSTALL),
                  Button(h, {
                    variant: 'text',
                    size: 'sm',
                    intent: 'noeffect',
                    onPress: options.onCopyInstall,
                  })
                    .class('install-copy')
                    .children(options.copied ? 'Copied' : 'Copy')
                )
            : null
        )
      ),
      MessageLoop(h, { log: options.log })
    )

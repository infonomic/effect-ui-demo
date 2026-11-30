import { Effect, Schema } from 'effect'
import { Command, Component, Head, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { About } from '../components/about.ts'
import { Hero, INSTALL } from '../components/hero.ts'
import { LogEntry } from '../components/message-loop.ts'
import { Clipboard } from '../services/clipboard.ts'

/** How many messages the hero's log keeps. */
const LOG_SIZE = 4

export const HomePageModel = Schema.Struct({
  installOpen: Schema.Boolean,
  copied: Schema.Boolean,
  // What the hero's panel shows: the latest messages, newest first, numbered.
  log: Schema.Array(LogEntry),
  handled: Schema.Number,
})
export type HomePageModel = typeof HomePageModel.Type

export const HomePageMessage = UiSchema.TaggedEnum({
  ToggledInstall: {},
  PressedCopyInstall: {},
  SucceededCopyInstall: {},
  FailedCopyInstall: {},
  CompletedWaitBeforeResetCopied: {},
})
export type HomePageMessage = typeof HomePageMessage.Type

/** Writes the install command to the clipboard. */
export class CopyInstall extends Command.Service<CopyInstall>()('home/CopyInstall', {
  success: HomePageMessage,
}) {
  static readonly layer = this.toLayer(
    Effect.gen(function* () {
      const clipboard = yield* Clipboard
      return () =>
        clipboard.writeText(INSTALL).pipe(
          Effect.match({
            onSuccess: () => HomePageMessage.SucceededCopyInstall(),
            onFailure: () => HomePageMessage.FailedCopyInstall(),
          })
        )
    })
  )
}

/** Holds "Copied" on the button for a moment, as the Code panel does. */
export const WaitBeforeResetCopied = Command.make('WaitBeforeResetCopied', {}, () =>
  Effect.sleep('1200 millis').pipe(Effect.as(HomePageMessage.CompletedWaitBeforeResetCopied()))
)

/** The next log: this message on top, numbered, and the oldest dropped. */
const logged = (model: HomePageModel, message: string, note: string) => ({
  handled: model.handled + 1,
  log: [{ n: model.handled + 1, message, note }, ...model.log].slice(0, LOG_SIZE),
})

/**
 * The page at `/`: the hero and the About section. The hero's panel shows this
 * component's own Model and the messages it has handled, so the page explains
 * the update loop by running it.
 */
export const HomePageNoDeps = Html.component({
  name: 'HomePage',
  model: HomePageModel,
  message: HomePageMessage,
}).make({
  init: () => ({ installOpen: false, copied: false, log: [], handled: 0 }),
  update: {
    ToggledInstall: ($) =>
      $.evolve({
        installOpen: !$.model.installOpen,
        ...logged($.model, 'ToggledInstall', `installOpen: ${!$.model.installOpen}`),
      }),
    PressedCopyInstall: ($) =>
      $.evolve(logged($.model, 'PressedCopyInstall', 'runs CopyInstall')).run(CopyInstall.make()),
    SucceededCopyInstall: ($) =>
      $.evolve({ copied: true, ...logged($.model, 'SucceededCopyInstall', 'copied: true') }).run(
        WaitBeforeResetCopied.make()
      ),
    FailedCopyInstall: ($) =>
      $.evolve({ copied: false, ...logged($.model, 'FailedCopyInstall', 'clipboard refused') }),
    CompletedWaitBeforeResetCopied: ($) =>
      $.evolve({
        copied: false,
        ...logged($.model, 'CompletedWaitBeforeResetCopied', 'copied: false'),
      }),
  },
  head: () => [Head.title('Home')],
  view: (h, model) =>
    h.div.class('home').children(
      Hero(h, {
        installOpen: model.installOpen,
        copied: model.copied,
        log: model.log,
        onToggleInstall: HomePageMessage.ToggledInstall(),
        onCopyInstall: HomePageMessage.PressedCopyInstall(),
      }),
      About(h)
    ),
})

/** The page with the Command it runs. `Clipboard` comes from the entry module. */
export const HomePage = HomePageNoDeps.pipe(Component.provide(CopyInstall.layer))

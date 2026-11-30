import { Effect, Schema } from 'effect'
import { Command, Component, Head, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { About } from '../components/about.ts'
import { Hero, INSTALL } from '../components/hero.ts'
import { LogEntry, PRESS } from '../components/message-loop.ts'
import { Clipboard } from '../services/clipboard.ts'

/** How many messages the hero's log keeps. */
const LOG_SIZE = 4

export const HomePageModel = Schema.Struct({
  installOpen: Schema.Boolean,
  copied: Schema.Boolean,
  // What the hero's loop shows: the latest messages, newest first, numbered.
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

// Each handler's source, as the hero's Update card prints it.
const handlers = {
  ToggledInstall:
    'ToggledInstall: ($) =>\n  $.evolve({\n    installOpen: !$.model.installOpen,\n  })',
  PressedCopyInstall: 'PressedCopyInstall: ($) =>\n  $.run(CopyInstall.make())',
  SucceededCopyInstall:
    'SucceededCopyInstall: ($) =>\n  $.evolve({ copied: true })\n    .run(WaitBeforeResetCopied.make())',
  FailedCopyInstall: 'FailedCopyInstall: ($) =>\n  $.evolve({ copied: false })',
  CompletedWaitBeforeResetCopied:
    'CompletedWaitBeforeResetCopied: ($) =>\n  $.evolve({ copied: false })',
} as const satisfies Record<HomePageMessage['_tag'], string>

const command = (name: string) => `the ${name} Command`

/**
 * The next Model: `change` applied, and the message on top of the log with the
 * Model it left, numbered, and the oldest entry dropped.
 */
const step = (
  model: HomePageModel,
  message: keyof typeof handlers,
  sender: string,
  change: Partial<Pick<HomePageModel, 'installOpen' | 'copied'>>,
  note?: string
) => {
  const state = { installOpen: model.installOpen, copied: model.copied, ...change }
  const n = model.handled + 1
  const entry: LogEntry = {
    n,
    message,
    note:
      note ??
      Object.entries(change)
        .map(([field, value]) => `${field}: ${value}`)
        .join(', '),
    sender,
    handler: handlers[message],
    changed: Object.keys(change)[0] ?? '',
    ...state,
  }
  return { ...state, handled: n, log: [entry, ...model.log].slice(0, LOG_SIZE) }
}

/**
 * The page at `/`: the hero and the About section. The hero's loop shows this
 * component's own messages, handlers and Model, so the page explains the
 * update loop by running it.
 */
export const HomePageNoDeps = Html.component({
  name: 'HomePage',
  model: HomePageModel,
  message: HomePageMessage,
}).make({
  init: () => ({ installOpen: false, copied: false, log: [], handled: 0 }),
  update: {
    ToggledInstall: ($) =>
      $.evolve(step($.model, 'ToggledInstall', PRESS, { installOpen: !$.model.installOpen })),
    PressedCopyInstall: ($) =>
      $.evolve(step($.model, 'PressedCopyInstall', PRESS, {}, 'runs CopyInstall')).run(
        CopyInstall.make()
      ),
    SucceededCopyInstall: ($) =>
      $.evolve(step($.model, 'SucceededCopyInstall', command('CopyInstall'), { copied: true })).run(
        WaitBeforeResetCopied.make()
      ),
    FailedCopyInstall: ($) =>
      $.evolve(
        step(
          $.model,
          'FailedCopyInstall',
          command('CopyInstall'),
          { copied: false },
          'clipboard refused'
        )
      ),
    CompletedWaitBeforeResetCopied: ($) =>
      $.evolve(
        step($.model, 'CompletedWaitBeforeResetCopied', command('WaitBeforeResetCopied'), {
          copied: false,
        })
      ),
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

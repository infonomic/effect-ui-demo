import { Schema } from 'effect'
import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { Tokens, tokenize } from './ui/code-block.ts'

/**
 * One handled message, with everything the loop's four cards show for it:
 * who sent it, the handler that ran, and the Model it left behind.
 */
export const LogEntry = Schema.Struct({
  n: Schema.Number,
  message: Schema.String,
  note: Schema.String,
  /** Who sent it, as the Message card says it: "a press", "the X Command". */
  sender: Schema.String,
  /** The handler's source, as the Update card prints it. */
  handler: Schema.String,
  /** The Model field the handler changed, or `''`. */
  changed: Schema.String,
  installOpen: Schema.Boolean,
  copied: Schema.Boolean,
})
export type LogEntry = typeof LogEntry.Type

/** The sender of a message that came from the view. */
export const PRESS = 'a press'

export interface MessageLoopOptions {
  /** The handled messages, newest first. Empty before the first one. */
  readonly log: ReadonlyArray<LogEntry>
}

// What the cards show before any message: the Model as `init` made it.
const idle: LogEntry = {
  n: 0,
  message: '',
  note: '',
  sender: '',
  handler: 'update: {\n  // one handler for each message\n}',
  changed: '',
  installOpen: false,
  copied: false,
}

const fields = ['installOpen', 'copied'] as const

type Body = <M>(h: Html.H<M>, entry: LogEntry) => View.Content<M> | ReadonlyArray<View.Content<M>>

const messageBody: Body = (h, entry) =>
  entry.n === 0
    ? [
        h.p.class('loop-big loop-big-idle').children('No message yet'),
        h.p.class('loop-sub').children('Press Get started to send one.'),
      ]
    : [
        h.p.class('loop-big').children(entry.message),
        h.p.class('loop-sub').children(`Message ${entry.n}, sent by ${entry.sender}.`),
      ]

const updateBody: Body = (h, entry) =>
  h.pre
    .class('loop-code code-tokens')
    .children(h.code.children(Tokens(h, tokenize(entry.handler, 'typescript'))))

// One field per line, as the Model reads in source; the changed one is marked.
const modelBody: Body = (h, entry) =>
  h.pre.class('loop-code code-tokens').children(
    h.code.children(
      h.span.class('loop-line').children(Tokens(h, tokenize('{', 'typescript'))),
      fields.map((field) =>
        h.span
          .class(entry.changed === field ? 'loop-line is-changed' : 'loop-line')
          .children(Tokens(h, tokenize(`  ${field}: ${entry[field]},`, 'typescript')))
      ),
      h.span.class('loop-line').children(Tokens(h, tokenize('}', 'typescript')))
    )
  )

// A small picture of what the view draws from that Model. Not the real
// controls: plain spans, hidden from assistive technology.
const viewBody: Body = (h, entry) =>
  h.div
    .class('loop-mini')
    .children(
      h.div
        .class('loop-mini-row')
        .children(
          h.span
            .class('loop-mini-button')
            .children(entry.installOpen ? 'Hide install command' : 'Get started'),
          h.span.class('loop-mini-link').children('Learn more')
        ),
      entry.installOpen
        ? h.div
            .class('loop-mini-install')
            .children(
              h.span.children('pnpm add effect…'),
              h.span.class('loop-mini-copy').children(entry.copied ? 'Copied' : 'Copy')
            )
        : null
    )

// Clockwise from the top left, which is also the order on a phone.
const cards = [
  { id: 'view', name: 'View', hint: 'what you see', body: viewBody },
  { id: 'message', name: 'Message', hint: 'what happened', body: messageBody },
  { id: 'update', name: 'Update', hint: 'what to do about it', body: updateBody },
  { id: 'model', name: 'Model', hint: 'what is true now', body: modelBody },
] as const

// The wire that leaves each card, towards the next one round.
const wires = { view: 'a', message: 'b', update: 'c', model: 'd' } as const

/**
 * The update loop as four live cards (View, Message, Update, Model) joined by
 * wires. Each message runs a beam round from Message to View, and each card
 * swaps to its new content as the beam reaches it: the timing is CSS, keyed
 * by the message's number so a new message restarts it. Between messages a
 * faint beam idles round the loop.
 */
export const MessageLoop = <M>(h: Html.H<M>, { log }: MessageLoopOptions) => {
  const now = log[0] ?? idle
  // What each card showed before this message, to fade out as the new fades in.
  const was = log[0] === undefined ? undefined : (log[1] ?? idle)
  const pressed = now.sender === PRESS
  return h.figure
    .class(`loop${now.n === 0 ? ' is-idle' : ''}${pressed ? ' from-press' : ''}`)
    .attr('aria-labelledby', 'loop-caption')
    .children(
      cards.flatMap((card) => [
        h.div
          .key(card.id)
          .class(`loop-card loop-card-${card.id}`)
          .children(
            h.div
              .class('loop-card-head')
              .children(
                h.span.class('loop-card-name').children(card.name),
                h.span.class('loop-card-hint').children(card.hint)
              ),
            h.div
              .key(`swap-${now.n}`)
              .class('loop-swap')
              .children(
                was === undefined
                  ? null
                  : h.div.class('loop-was').attr('aria-hidden', 'true').children(card.body(h, was)),
                h.div.class('loop-now').attr('data-now', card.id).children(card.body(h, now))
              ),
            now.n === 0 ? null : h.span.key(`ring-${now.n}`).class('loop-ring')
          ),
        h.div
          .key(`wire-${card.id}`)
          .class(`loop-wire loop-wire-${wires[card.id]}`)
          .attr('aria-hidden', 'true')
          .children(
            h.span.class('loop-wire-line').children(
              h.span.key(`idle-${now.n}`).class('loop-beam loop-beam-idle'),
              // The wire from View carries the press itself, so it runs only
              // for a message the view sent.
              now.n === 0 || (card.id === 'view' && !pressed)
                ? null
                : h.span.key(`run-${now.n}`).class('loop-beam loop-beam-run')
            ),
            now.n === 0 || (card.id === 'view' && !pressed)
              ? null
              : h.span.key(`tip-${now.n}`).class('loop-tip')
          ),
      ]),
      h.p
        .class('sr-only')
        .attr('aria-live', 'polite')
        .children(now.n === 0 ? '' : `${now.message}: ${now.note}`),
      h.figcaption
        .class('sr-only')
        .attr('id', 'loop-caption')
        .children("This hero's update loop: the latest message, its handler, and the Model.")
    )
}

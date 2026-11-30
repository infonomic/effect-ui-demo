import { Schema } from 'effect'
import type { Html } from '@effect/ui/html'

import { CodeBlock, tokenize } from './ui/code-block.ts'

/** One handled message, as the hero's panel lists it. */
export const LogEntry = Schema.Struct({
  n: Schema.Number,
  message: Schema.String,
  note: Schema.String,
})
export type LogEntry = typeof LogEntry.Type

export interface MessageLoopOptions {
  /** The Model as the panel prints it: plain fields, no log. */
  readonly model: Readonly<Record<string, boolean | number | string>>
  readonly log: ReadonlyArray<LogEntry>
}

// The ring: centre (100, 100), radius 72, in a 260 × 226 view box.
const CENTRE = 100
const RADIUS = 72

/** A point on the ring, `degrees` clockwise from the top. */
const at = (degrees: number) => {
  const radians = (degrees * Math.PI) / 180
  return {
    x: Math.round((CENTRE + RADIUS * Math.sin(radians)) * 100) / 100,
    y: Math.round((CENTRE - RADIUS * Math.cos(radians)) * 100) / 100,
  }
}

// The four stations, clockwise from the top, and the order a press goes round
// them: a message arrives, update makes the next model, and the view redraws.
const stations = [
  { label: 'view', degrees: 0, anchor: 'middle', dx: 0, dy: -14, order: 3 },
  { label: 'message', degrees: 90, anchor: 'start', dx: 14, dy: 4.5, order: 0 },
  { label: 'update', degrees: 180, anchor: 'middle', dx: 0, dy: 22, order: 1 },
  { label: 'model', degrees: 270, anchor: 'end', dx: -14, dy: 4.5, order: 2 },
] as const

// One arc per quarter, clockwise, stopping short of each station; the
// arrowhead shows the direction.
const arcs = stations.map(({ degrees }) => {
  const from = at(degrees + 13)
  const to = at(degrees + 77)
  return `M ${from.x} ${from.y} A ${RADIUS} ${RADIUS} 0 0 1 ${to.x} ${to.y}`
})

// One field per line, as the Model reads in source.
const printModel = (model: MessageLoopOptions['model']) =>
  `{\n${Object.entries(model)
    .map(([key, value]) => `  ${key}: ${typeof value === 'string' ? `'${value}'` : value},`)
    .join('\n')}\n}`

/**
 * The update loop (message → update → model → view), the current Model, and
 * the latest messages. A pulse goes round the loop on a slow cycle, lighting
 * each station as it passes. The cycle is keyed by the latest message's
 * number, so a new message restarts it at once, from `message`.
 */
export const MessageLoop = <M>(h: Html.H<M>, { model, log }: MessageLoopOptions) =>
  h.figure
    .class('loop')
    .attr('aria-labelledby', 'loop-caption')
    .children(
      h.div.class('loop-diagram').children(
        h.svg
          .attr('viewBox', '-30 -10 260 226')
          .attr('aria-hidden', 'true')
          .children(
            h.defs.children(
              h.marker
                .attr('id', 'loop-arrow')
                .attr('viewBox', '0 0 10 10')
                .attr('refX', '7')
                .attr('refY', '5')
                .attr('markerWidth', '7')
                .attr('markerHeight', '7')
                .attr('orient', 'auto-start-reverse')
                .children(h.path.class('loop-arrowhead').attr('d', 'M 1 1 L 8 5 L 1 9'))
            ),
            arcs.map((d, index) =>
              h.path
                .key(`arc-${index}`)
                .class('loop-arc')
                .attr('d', d)
                .attr('marker-end', 'url(#loop-arrow)')
            ),
            stations.map((station) => {
              const point = at(station.degrees)
              return h.g.key(station.label).children(
                h.circle
                  .class('loop-station')
                  .attr('cx', String(point.x))
                  .attr('cy', String(point.y))
                  .attr('r', '5'),
                h.svgText
                  .class('loop-label')
                  .attr('x', String(point.x + station.dx))
                  .attr('y', String(point.y + station.dy))
                  .attr('text-anchor', station.anchor)
                  .children(station.label)
              )
            }),
            // The cycle: a glow at each station in turn, and the pulse.
            h.g.key(`cycle-${log[0]?.n ?? 0}`).children(
              stations.map((station) => {
                const point = at(station.degrees)
                return h.circle
                  .key(station.label)
                  .class(`loop-glow loop-glow-${station.order}`)
                  .attr('cx', String(point.x))
                  .attr('cy', String(point.y))
                  .attr('r', '11')
              }),
              // Rotated about the ring's centre: the outer group moves the
              // origin there, so the pulse turns about (0, 0).
              h.g
                .attr('transform', `translate(${CENTRE} ${CENTRE})`)
                .children(
                  h.g
                    .class('loop-pulse')
                    .children(h.circle.attr('cx', '0').attr('cy', String(-RADIUS)).attr('r', '6'))
                )
            )
          )
      ),
      h.div.class('loop-state').children(
        h.div.children(
          h.p.class('loop-heading').children('Model'),
          CodeBlock(h, {
            tokens: tokenize(printModel(model), 'typescript'),
            language: 'typescript',
          })
        ),
        h.div.children(
          h.p.class('loop-heading').children('Messages'),
          log.length === 0
            ? h.p.class('loop-empty').children('Press Get started: the message lands here.')
            : h.ol
                .class('loop-log')
                .attr('aria-live', 'polite')
                .children(
                  log.map((entry) =>
                    h.li
                      .key(String(entry.n))
                      .attr('value', String(entry.n))
                      .children(
                        h.span.class('loop-n').children(String(entry.n)),
                        h.code.class('loop-message').children(entry.message),
                        h.span.class('loop-note').children(entry.note)
                      )
                  )
                )
        )
      ),
      h.figcaption
        .class('sr-only')
        .attr('id', 'loop-caption')
        .children("This hero's Model and the messages it has handled, newest first.")
    )

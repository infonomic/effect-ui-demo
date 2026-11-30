import { Context, Data, Effect, Layer } from 'effect'

export class ClipboardError extends Data.TaggedError('ClipboardError')<{
  readonly cause: unknown
}> {}

/**
 * The system clipboard. Effect UI reads pasted text but has no helper for
 * writing, so the browser API sits behind a service a test can fake.
 */
export class Clipboard extends Context.Service<
  Clipboard,
  { readonly writeText: (text: string) => Effect.Effect<void, ClipboardError> }
>()('hello-effect/Clipboard') {
  static readonly browser = Layer.succeed(Clipboard, {
    writeText: (text) =>
      Effect.tryPromise({
        try: () => navigator.clipboard.writeText(text),
        catch: (cause) => new ClipboardError({ cause }),
      }),
  })
}

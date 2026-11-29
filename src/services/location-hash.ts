import { Context, Layer, Stream } from 'effect'

// The URL's hash ("#about"), now and on every change. A platform service, so
// the entry module provides the browser Layer and a test provides its own.
export class LocationHash extends Context.Service<
  LocationHash,
  {
    readonly changes: Stream.Stream<string>
  }
>()('hello-effect/LocationHash') {
  static readonly browser = Layer.sync(LocationHash, () => ({
    changes: Stream.concat(
      // The current hash first, so a page opened at /#about highlights About.
      Stream.sync(() => window.location.hash),
      Stream.fromEventListener(window, 'hashchange').pipe(Stream.map(() => window.location.hash))
    ),
  }))
}

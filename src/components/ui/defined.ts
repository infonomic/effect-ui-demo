/** The fields of `T`, optional, with `undefined` taken out of each type. */
export type Defined<T> = { [K in keyof T]?: Exclude<T[K], undefined> }

/**
 * Copies only the fields that are set. With `exactOptionalPropertyTypes`, an
 * optional prop takes no `undefined`, so an adapter passes its optional
 * options through as `...defined({ name, disabled })`.
 */
export const defined = <T extends object>(fields: T): Defined<T> =>
  Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value !== undefined)
  ) as Defined<T>

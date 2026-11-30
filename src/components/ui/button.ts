import type { Html } from '@effect/ui/html'
import { Button as KitButton } from '@effect/ui-kit'

import { type ButtonClassOptions, buttonClasses } from '@infonomic/uikit/classes/button'

export interface ButtonOptions<Msg> extends ButtonClassOptions {
  readonly onPress?: Msg
  readonly disabled?: boolean
}

/**
 * An @effect/ui-kit Button styled by @infonomic/uikit. Behaviour (press, keyboard,
 * disabled) is the Effect kit's; every class comes from the uikit helper, plain
 * `infonomic-*` hooks included. Returns the builder, so the caller adds
 * attributes and children.
 */
export const Button = <Msg>(h: Html.H<Msg>, options: ButtonOptions<Msg> = {}) => {
  const { onPress, disabled = false, ...choices } = options
  return KitButton(h, {
    props: { disabled },
    ...(onPress === undefined ? {} : { onPress }),
  }).class(buttonClasses(choices))
}

/** A link drawn as a uikit button: for a call to action that goes somewhere. */
export const ButtonLink = <Msg>(h: Html.H<Msg>, href: string, options: ButtonClassOptions = {}) =>
  h.a.class(buttonClasses(options)).attr('href', href)

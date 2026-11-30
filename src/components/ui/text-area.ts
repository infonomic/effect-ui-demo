import type { Html } from '@effect/ui/html'
import { Field } from '@effect/ui-kit'

import { errorTextClasses } from '@infonomic/uikit/classes/error-text'
import { helpTextClasses } from '@infonomic/uikit/classes/help-text'
import { inputClasses } from '@infonomic/uikit/classes/input'
import { labelClasses } from '@infonomic/uikit/classes/label'
import { textAreaClasses } from '@infonomic/uikit/classes/text-area'

import { defined } from './defined.ts'

export interface TextAreaOptions<Msg> {
  readonly key?: string
  readonly label: string
  /** The text in the field. The caller owns it. */
  readonly value: string
  /** The message for each edit. */
  readonly onUpdate: (value: string) => Msg
  /** Help text under the field, which describes it, such as a character count. */
  readonly help?: string
  /** An error under the field. Setting one marks the field invalid. */
  readonly error?: string
  readonly disabled?: boolean
  readonly placeholder?: string
  /** Visible lines: 4 when left out. */
  readonly rows?: number
}

/**
 * A native `<textarea>` (the Effect kit has no text area of its own) inside
 * an @effect/ui-kit Field, which wires the label, description, error,
 * `aria-invalid` and `disabled`. The @infonomic/uikit text-area classes
 * include the Input ones.
 */
export const TextArea = <Msg>(h: Html.H<Msg>, options: TextAreaOptions<Msg>) => {
  const invalid = options.error !== undefined
  const disabled = options.disabled === true
  return Field(h, {
    ...defined({ key: options.key }),
    props: {
      invalid,
      disabled,
      described: options.help !== undefined,
      filled: options.value !== '',
    },
    view: (field) =>
      field.root(h.div.class(inputClasses.wrapper)).children(
        field
          .label(h.label.class(`${labelClasses.root({ size: 'md' })} ${inputClasses.label}`))
          .children(options.label),
        field
          .control(h.textarea.class(textAreaClasses({ variant: 'outlined', error: invalid })))
          .attr('rows', String(options.rows ?? 4))
          .attr('placeholder', options.placeholder)
          .value(options.value)
          .on('input', ({ value }) => options.onUpdate(value)),
        options.help === undefined
          ? null
          : field
              .description(h.p.class(`${helpTextClasses({ size: 'md' })} ${inputClasses.helpText}`))
              .children(options.help),
        field.error(h.p.class(errorTextClasses({ size: 'md' })))?.children(options.error ?? '')
      ),
  })
}

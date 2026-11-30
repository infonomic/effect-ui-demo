import type { Html } from '@effect/ui/html'
import { Field, Input } from '@effect/ui-kit'

import { errorTextClasses } from '@infonomic/uikit/classes/error-text'
import { helpTextClasses } from '@infonomic/uikit/classes/help-text'
import { inputClasses } from '@infonomic/uikit/classes/input'
import { labelClasses } from '@infonomic/uikit/classes/label'

import { defined } from './defined.ts'

export interface TextFieldOptions<Msg> {
  readonly key?: string
  readonly label: string
  /** The text in the field. The caller owns it. */
  readonly value: string
  /** The message for each edit. A field without one can't be edited. */
  readonly onUpdate?: (value: string) => Msg
  /** Help text under the field, which describes it. */
  readonly help?: string
  /** An error under the field. Setting one marks the field invalid. */
  readonly error?: string
  readonly disabled?: boolean
  readonly placeholder?: string
  /** The input's `type`: `text` when left out. */
  readonly type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
}

/**
 * One labelled text field. The @effect/ui-kit Field writes the ids, `for`,
 * `aria-describedby`, `aria-invalid` and the error's alert role; the
 * @infonomic/uikit classes draw the wrapper, label, field and the help or
 * error text.
 */
export const TextField = <Msg>(h: Html.H<Msg>, options: TextFieldOptions<Msg>) => {
  const invalid = options.error !== undefined
  const disabled = options.disabled === true
  const onUpdate = options.onUpdate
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
        h.div.class(inputClasses.container).children(
          Input(h, {
            element: field.control(
              h.input.class(inputClasses.root({ size: 'md', error: invalid }))
            ),
            props: { value: options.value, disabled },
            ...(onUpdate === undefined ? {} : { onUpdate: ({ value }) => onUpdate(value) }),
          })
            .attr('type', options.type ?? 'text')
            .attr('placeholder', options.placeholder)
        ),
        options.help === undefined
          ? null
          : field
              .description(h.p.class(`${helpTextClasses({ size: 'md' })} ${inputClasses.helpText}`))
              .children(options.help),
        field.error(h.p.class(errorTextClasses({ size: 'md' })))?.children(options.error ?? '')
      ),
  })
}

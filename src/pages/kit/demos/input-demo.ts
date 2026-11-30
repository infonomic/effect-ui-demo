import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Field, Input } from '@effect/ui-kit'

import { errorTextClasses } from '@infonomic/uikit/classes/error-text'
import { helpTextClasses } from '@infonomic/uikit/classes/help-text'
import { inputClasses } from '@infonomic/uikit/classes/input'
import { labelClasses } from '@infonomic/uikit/classes/label'

import { DemoPanel } from '../demo-panel.ts'

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/** Whether the email field holds something other than an address. */
export const isInvalidEmail = (email: string) => email !== '' && !EMAIL.test(email)

export const InputDemoModel = Schema.Struct({
  name: Schema.String,
  username: Schema.String,
  email: Schema.String,
})
export type InputDemoModel = typeof InputDemoModel.Type

export const InputDemoMessage = UiSchema.TaggedEnum({
  UpdatedNameInput: { value: Schema.String },
  UpdatedUsernameInput: { value: Schema.String },
  UpdatedEmailInput: { value: Schema.String },
})
export type InputDemoMessage = typeof InputDemoMessage.Type

interface TextFieldOptions {
  readonly key: string
  readonly label: string
  readonly value: string
  readonly onUpdate?: (value: string) => InputDemoMessage
  readonly help?: string
  readonly error?: string
  readonly disabled?: boolean
  readonly placeholder?: string
}

/**
 * One labelled text field. The Effect kit Field writes the ids, `for`,
 * `aria-describedby`, `aria-invalid` and the error's alert role; the uikit
 * classes draw the wrapper, label, field and the help or error text.
 */
const TextField = (h: Html.H<InputDemoMessage>, options: TextFieldOptions) => {
  const invalid = options.error !== undefined
  const disabled = options.disabled === true
  return Field(h, {
    key: options.key,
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
            ...(options.onUpdate === undefined
              ? {}
              : { onUpdate: ({ value }) => options.onUpdate?.(value) }),
          }).attr('placeholder', options.placeholder)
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

/** Text fields: plain, with help text, invalid with an error, and disabled. */
export const InputDemo = Html.component({
  name: 'InputDemo',
  model: InputDemoModel,
  message: InputDemoMessage,
}).make({
  init: () => ({ name: '', username: 'ada', email: 'ada@example' }),
  update: {
    UpdatedNameInput: ($, { value }) => $.evolve({ name: value }),
    UpdatedUsernameInput: ($, { value }) => $.evolve({ username: value }),
    UpdatedEmailInput: ($, { value }) => $.evolve({ email: value }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'input',
      title: 'Input',
      description:
        'The Effect kit Field and Input, with uikit input, label, help and error text classes.',
      children: [
        TextField(h, {
          key: 'name',
          label: 'Name',
          value: model.name,
          placeholder: 'Ada Lovelace',
          onUpdate: (value) => InputDemoMessage.UpdatedNameInput({ value }),
        }),
        TextField(h, {
          key: 'username',
          label: 'Username',
          value: model.username,
          help: 'Shown on your public profile.',
          onUpdate: (value) => InputDemoMessage.UpdatedUsernameInput({ value }),
        }),
        TextField(h, {
          key: 'email',
          label: 'Email',
          value: model.email,
          onUpdate: (value) => InputDemoMessage.UpdatedEmailInput({ value }),
          ...(isInvalidEmail(model.email)
            ? { error: 'Enter an address like ada@example.com.' }
            : {}),
        }),
        TextField(h, {
          key: 'company',
          label: 'Company',
          value: 'Analytical Engines Ltd',
          disabled: true,
        }),
      ],
    }),
})

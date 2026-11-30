import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { TextField } from '../../../components/ui/text-field.ts'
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
        'The TextField adapter: the Effect kit Field and Input, with uikit input, label, help and error text classes.',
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
          type: 'email',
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

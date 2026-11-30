import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { TextArea } from '../../../components/ui/text-area.ts'
import { DemoPanel } from '../demo-panel.ts'

export const LIMIT = 140

export const TextAreaDemoModel = Schema.Struct({ bio: Schema.String })
export type TextAreaDemoModel = typeof TextAreaDemoModel.Type

export const TextAreaDemoMessage = UiSchema.TaggedEnum({
  UpdatedBioTextArea: { value: Schema.String },
})
export type TextAreaDemoMessage = typeof TextAreaDemoMessage.Type

/**
 * A bio on the TextArea adapter, with a character count. Past the limit, the
 * field turns invalid.
 */
export const TextAreaDemo = Html.component({
  name: 'TextAreaDemo',
  model: TextAreaDemoModel,
  message: TextAreaDemoMessage,
}).make({
  init: () => ({ bio: 'Mathematician and writer, working on the Analytical Engine.' }),
  update: { UpdatedBioTextArea: ($, { value }) => $.evolve({ bio: value }) },
  view: (h, model) => {
    const tooLong = model.bio.length > LIMIT
    return DemoPanel(h, {
      id: 'text-area',
      title: 'Text area',
      description: `A native textarea in an Effect kit Field. It turns invalid past ${LIMIT} characters.`,
      children: [
        TextArea(h, {
          label: 'Bio',
          value: model.bio,
          help: `${model.bio.length} / ${LIMIT}`,
          onUpdate: (value) => TextAreaDemoMessage.UpdatedBioTextArea({ value }),
          ...(tooLong ? { error: `Keep it to ${LIMIT} characters.` } : {}),
        }),
      ],
    })
  },
})

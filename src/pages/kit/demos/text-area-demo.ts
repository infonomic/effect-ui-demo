import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Field } from '@effect/ui-kit'

import { errorTextClasses } from '@infonomic/uikit/classes/error-text'
import { helpTextClasses } from '@infonomic/uikit/classes/help-text'
import { inputClasses } from '@infonomic/uikit/classes/input'
import { labelClasses } from '@infonomic/uikit/classes/label'
import { textAreaClasses } from '@infonomic/uikit/classes/text-area'

import { DemoPanel } from '../demo-panel.ts'

export const LIMIT = 140

export const TextAreaDemoModel = Schema.Struct({ bio: Schema.String })
export type TextAreaDemoModel = typeof TextAreaDemoModel.Type

export const TextAreaDemoMessage = UiSchema.TaggedEnum({
  UpdatedBioTextArea: { value: Schema.String },
})
export type TextAreaDemoMessage = typeof TextAreaDemoMessage.Type

/**
 * A native <textarea> (the Effect kit has no text area of its own) inside an
 * Effect kit Field, with uikit text-area classes, which include the Input ones.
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
        Field(h, {
          props: { invalid: tooLong, described: true, filled: model.bio !== '' },
          view: (field) =>
            field.root(h.div.class(inputClasses.wrapper)).children(
              field
                .label(h.label.class(`${labelClasses.root({ size: 'sm' })} ${inputClasses.label}`))
                .children('Bio'),
              field
                .control(h.textarea.class(textAreaClasses({ variant: 'outlined', error: tooLong })))
                .attr('rows', '4')
                .value(model.bio)
                .on('input', ({ value }) => TextAreaDemoMessage.UpdatedBioTextArea({ value })),
              field
                .description(
                  h.p.class(`${helpTextClasses({ size: 'sm' })} ${inputClasses.helpText}`)
                )
                .children(`${model.bio.length} / ${LIMIT}`),
              field
                .error(h.p.class(errorTextClasses({ size: 'sm' })))
                ?.children(`Keep it to ${LIMIT} characters.`)
            ),
        }),
      ],
    })
  },
})

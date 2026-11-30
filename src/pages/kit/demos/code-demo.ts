import './code-demo.css'

import { Effect, Schema } from 'effect'
import { Command, Component, UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'

import buttonSource from '../../../components/ui/button.ts?raw'
import { CodeBlock, type CodeLanguage, tokenize } from '../../../components/ui/code-block.ts'
import { Tabs } from '../../../components/ui/tabs.ts'
import tabsAdapterSource from '../../../components/ui/tabs.ts?raw'
import { Clipboard } from '../../../services/clipboard.ts'
import { DemoPanel } from '../demo-panel.ts'
import tabsSceneSource from './tabs-demo.scene.test.ts?raw'
import tabsSource from './tabs-demo.ts?raw'

// Real files from this repo, read at build time: the Tabs panel on this page,
// the adapter it draws the tabs with, its Scene test, and the adapter that
// styles the Effect kit Button.
const files = [
  { value: 'tabs-demo', label: 'tabs-demo.ts', language: 'typescript', source: tabsSource },
  { value: 'tabs', label: 'ui/tabs.ts', language: 'typescript', source: tabsAdapterSource },
  {
    value: 'tabs-scene',
    label: 'tabs-demo.scene.test.ts',
    language: 'typescript',
    source: tabsSceneSource,
  },
  { value: 'button', label: 'ui/button.ts', language: 'typescript', source: buttonSource },
] as const satisfies ReadonlyArray<{
  readonly value: string
  readonly label: string
  readonly language: CodeLanguage
  readonly source: string
}>

// Tokenized once: the samples never change.
const tokens = new Map(files.map((file) => [file.value, tokenize(file.source, file.language)]))

export const CodeDemoModel = Schema.Struct({
  file: Schema.String,
  // The file whose copy button shows "Copied", for a moment after a copy.
  copied: Schema.NullOr(Schema.String),
})
export type CodeDemoModel = typeof CodeDemoModel.Type

export const CodeDemoMessage = UiSchema.TaggedEnum({
  SelectedCodeTab: { value: Schema.String },
  PressedCopyCode: { file: Schema.String },
  SucceededCopyCode: { file: Schema.String },
  FailedCopyCode: { file: Schema.String },
  CompletedWaitBeforeResetCopied: { file: Schema.String },
})
export type CodeDemoMessage = typeof CodeDemoMessage.Type

/** Writes a file's source to the clipboard. */
export class CopyCode extends Command.Service<CopyCode>()('kit/CopyCode', {
  args: { file: Schema.String, text: Schema.String },
  success: CodeDemoMessage,
}) {
  static readonly layer = this.toLayer(
    Effect.gen(function* () {
      const clipboard = yield* Clipboard
      return ({ file, text }) =>
        clipboard.writeText(text).pipe(
          Effect.match({
            onSuccess: () => CodeDemoMessage.SucceededCopyCode({ file }),
            onFailure: () => CodeDemoMessage.FailedCopyCode({ file }),
          })
        )
    })
  )
}

/** Holds "Copied" for as long as the uikit's React CopyButton does. */
export const WaitBeforeResetCopied = Command.make(
  'WaitBeforeResetCopied',
  { args: { file: Schema.String } },
  ({ file }) =>
    Effect.sleep('900 millis').pipe(
      Effect.as(CodeDemoMessage.CompletedWaitBeforeResetCopied({ file }))
    )
)

const sourceOf = (file: string) => files.find((entry) => entry.value === file)?.source ?? ''

export const CodeDemoNoDeps = Html.component({
  name: 'CodeDemo',
  model: CodeDemoModel,
  message: CodeDemoMessage,
}).make({
  init: () => ({ file: 'tabs-demo', copied: null }),
  update: {
    SelectedCodeTab: ($, { value }) => $.evolve({ file: value }),
    PressedCopyCode: ($, { file }) => $.run(CopyCode.make({ file, text: sourceOf(file) })),
    SucceededCopyCode: ($, { file }) =>
      $.evolve({ copied: file }).run(WaitBeforeResetCopied.make({ file })),
    FailedCopyCode: ($) => $.evolve({ copied: null }),
    // A later copy restarts the wait; only the latest one clears the mark.
    CompletedWaitBeforeResetCopied: ($, { file }) =>
      $.evolve({ copied: (copied) => (copied === file ? null : copied) }),
  },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'code',
      title: 'Code',
      description:
        'The Tabs panel on this page: the demo, the adapter that draws it, its Scene test, and the Button adapter. Highlighted with Prism in the Byline One Light and One Dark palettes.',
      span: 'full',
      children: [
        Tabs(h, {
          value: model.file,
          tabs: files,
          className: 'code-tabs',
          onSelect: (value) => CodeDemoMessage.SelectedCodeTab({ value }),
          panel: (file) =>
            CodeBlock(h, {
              tokens: tokens.get(file.value) ?? [],
              language: file.language,
              copy: {
                onPress: CodeDemoMessage.PressedCopyCode({ file: file.value }),
                copied: model.copied === file.value,
              },
            }),
        }),
      ],
    }),
})

/** The panel with the Command it runs. `Clipboard` comes from the entry module. */
export const CodeDemo = CodeDemoNoDeps.pipe(Component.provide(CopyCode.layer))

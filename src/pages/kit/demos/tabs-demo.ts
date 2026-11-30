import { Schema } from 'effect'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Tabs } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { tabsClasses } from '@infonomic/uikit/classes/tabs'

import { DemoPanel } from '../demo-panel.ts'

const tabs = [
  {
    value: 'behaviour',
    label: 'Behaviour',
    body: '@effect/ui-kit owns the ids, ARIA, roving focus and arrow keys, and writes state as data attributes such as data-active and data-hidden.',
  },
  {
    value: 'styles',
    label: 'Styles',
    body: '@infonomic/uikit supplies the classes and the stylesheets that read those attributes, through its framework-neutral classes/* entries.',
  },
  {
    value: 'layers',
    label: 'Layers',
    body: 'Kit, site and override rules sit in named cascade layers, so a host restyle wins without raising specificity.',
  },
] as const

export const TabsDemoModel = Schema.Struct({ tab: Schema.String })
export type TabsDemoModel = typeof TabsDemoModel.Type

export const TabsDemoMessage = UiSchema.TaggedEnum({ SelectedTab: { value: Schema.String } })
export type TabsDemoMessage = typeof TabsDemoMessage.Type

export const TabsDemo = Html.component({
  name: 'TabsDemo',
  model: TabsDemoModel,
  message: TabsDemoMessage,
}).make({
  init: () => ({ tab: 'behaviour' }),
  update: { SelectedTab: ($, { value }) => $.evolve({ tab: value }) },
  view: (h, model) =>
    DemoPanel(h, {
      id: 'tabs',
      title: 'Tabs',
      description: 'Arrow keys move between tabs. Each tab is drawn as a uikit Button.',
      children: [
        Tabs(h, {
          props: { value: model.tab, tabs: tabs.map(({ value }) => ({ value })) },
          onEmit: { Selected: ({ value }) => TabsDemoMessage.SelectedTab({ value }) },
          view: (tabsParts) =>
            tabsParts.root(h.div.class(tabsClasses.root)).children(
              tabsParts.list(h.div.class(tabsClasses.list)).children(
                tabs.map((tab) =>
                  tabsParts
                    .tab({
                      element: h.button.class(
                        `${buttonClasses({
                          size: 'sm',
                          variant: tab.value === model.tab ? 'filled' : 'outlined',
                        })} ${tabsClasses.trigger}`
                      ),
                      value: tab.value,
                    })
                    .children(tab.label)
                )
              ),
              tabs.map((tab) =>
                tabsParts
                  .panel({ element: h.div.class(tabsClasses.content), value: tab.value })
                  ?.children(h.p.children(tab.body))
              )
            ),
        }),
      ],
    }),
})

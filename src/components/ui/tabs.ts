import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { Tabs as KitTabs } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { tabsClasses } from '@infonomic/uikit/classes/tabs'

/** One tab: its value, the text on its button, and whether it can be picked. */
export interface TabsItem {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface TabsOptions<Msg, T extends TabsItem> {
  readonly key?: string
  /** The active tab's value. The caller owns it. */
  readonly value: string
  readonly tabs: ReadonlyArray<T>
  /** The message for a tab the user activated. */
  readonly onSelect: (value: string) => Msg
  /** The active tab's panel content. Only the active panel is drawn. */
  readonly panel: (tab: T) => View.Input<Msg>
  /** Another class on the root, for a host restyle. */
  readonly className?: string
}

/**
 * An @effect/ui-kit Tabs drawn with @infonomic/uikit's tabs classes, each tab
 * a small uikit Button: filled while active, outlined otherwise. The kit owns
 * the ids, ARIA, roving focus and arrow keys.
 */
export const Tabs = <Msg, T extends TabsItem>(h: Html.H<Msg>, options: TabsOptions<Msg, T>) =>
  KitTabs(h, {
    ...(options.key === undefined ? {} : { key: options.key }),
    props: {
      value: options.value,
      tabs: options.tabs.map(({ value, disabled }) =>
        disabled === undefined ? { value } : { value, disabled }
      ),
    },
    onEmit: { Selected: ({ value }) => options.onSelect(value) },
    view: (tabsParts) =>
      tabsParts
        .root(
          h.div.class(
            options.className === undefined
              ? tabsClasses.root
              : `${tabsClasses.root} ${options.className}`
          )
        )
        .children(
          tabsParts.list(h.div.class(tabsClasses.list)).children(
            options.tabs.map((tab) =>
              tabsParts
                .tab({
                  element: h.button.class(
                    `${buttonClasses({
                      size: 'sm',
                      variant: tab.value === options.value ? 'filled' : 'outlined',
                    })} ${tabsClasses.trigger}`
                  ),
                  value: tab.value,
                })
                .children(tab.label)
            )
          ),
          options.tabs.map((tab) =>
            tabsParts
              .panel({ element: h.div.class(tabsClasses.content), value: tab.value })
              ?.children(options.panel(tab))
          )
        ),
  })

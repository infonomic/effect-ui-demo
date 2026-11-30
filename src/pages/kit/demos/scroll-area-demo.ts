import './scroll-area-demo.css'

import type { Html } from '@effect/ui/html'
import { ScrollArea } from '@effect/ui-kit'

import { scrollAreaClasses } from '@infonomic/uikit/classes/scroll-area'

import { DemoPanel } from '../demo-panel.ts'

const components = [
  'Accordion',
  'AlertDialog',
  'Autocomplete',
  'Avatar',
  'Button',
  'Calendar',
  'Checkbox',
  'CheckboxGroup',
  'Collapsible',
  'Combobox',
  'ContextMenu',
  'Dialog',
  'Drawer',
  'Field',
  'Fieldset',
  'Form',
  'Input',
  'Menu',
  'Menubar',
  'Meter',
  'NavigationMenu',
  'NumberField',
  'Popover',
  'Progress',
  'RadioGroup',
  'ScrollArea',
  'Select',
  'Separator',
  'Slider',
  'Switch',
  'Tabs',
  'Toast',
  'Toggle',
  'ToggleGroup',
  'Toolbar',
  'Tooltip',
]

/**
 * The Effect kit ScrollArea, which measures the content and drives custom
 * scrollbars, drawn with the uikit scroll-area classes.
 */
export const ScrollAreaDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'scroll-area',
    title: 'Scroll area',
    description:
      'Custom scrollbars over a native scroller. Drag the thumb, or focus it and use the keys.',
    children: [
      ScrollArea(h, {
        view: (scrollArea) =>
          scrollArea.root(h.div.class(`${scrollAreaClasses.root} demo-scroll-area`)).children(
            scrollArea
              .viewport(
                h.div.class(scrollAreaClasses.viewport).attr('aria-label', 'Kit components')
              )
              .children(
                scrollArea
                  .content(h.div)
                  .children(
                    h.ul
                      .class('demo-scroll-list')
                      .children(components.map((name) => h.li.key(name).children(name)))
                  )
              ),
            scrollArea.scrollbar({
              element: h.div.class(scrollAreaClasses.scrollbar),
              thumb: h.div.class(scrollAreaClasses.thumb),
            }),
            scrollArea.corner(h.div.class(scrollAreaClasses.corner))
          ),
      }),
    ],
  })

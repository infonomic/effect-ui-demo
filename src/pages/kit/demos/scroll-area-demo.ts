import './scroll-area-demo.css'

import type { Html } from '@effect/ui/html'

import { ScrollArea } from '../../../components/ui/scroll-area.ts'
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

/** The ScrollArea adapter over a list of every Effect kit component. */
export const ScrollAreaDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'scroll-area',
    title: 'Scroll area',
    description:
      'Custom scrollbars over a native scroller. Drag the thumb, or focus it and use the keys.',
    children: [
      ScrollArea(h, {
        label: 'Kit components',
        className: 'demo-scroll-area',
        children: [
          h.ul
            .class('demo-scroll-list')
            .children(components.map((name) => h.li.key(name).children(name))),
        ],
      }),
    ],
  })

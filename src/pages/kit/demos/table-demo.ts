import type { Html } from '@effect/ui/html'

import { Table } from '../../../components/ui/table.ts'
import { DemoPanel } from '../demo-panel.ts'

// Every adapter in src/components/ui: the Effect kit component it wraps, if
// any, and the uikit classes that draw it.
const adapters = [
  { name: 'Accordion', file: 'accordion.ts', kit: 'Accordion', uikit: 'accordion' },
  { name: 'Alert', file: 'alert.ts', kit: null, uikit: 'alert' },
  { name: 'Avatar', file: 'avatar.ts', kit: 'Avatar', uikit: 'avatar' },
  { name: 'Badge', file: 'badge.ts', kit: null, uikit: 'badge' },
  { name: 'Button', file: 'button.ts', kit: 'Button', uikit: 'button' },
  {
    name: 'Checkbox',
    file: 'checkbox.ts',
    kit: 'Checkbox, CheckboxGroup',
    uikit: 'checkbox, checkbox-group',
  },
  { name: 'Chip', file: 'chip.ts', kit: 'Toggle', uikit: 'chip' },
  { name: 'Drawer', file: 'drawer.ts', kit: 'Drawer', uikit: 'drawer' },
  { name: 'Dropdown', file: 'dropdown.ts', kit: 'Menu', uikit: 'dropdown' },
  { name: 'Loaders', file: 'loaders.ts', kit: null, uikit: 'ring, ellipses, spinner' },
  { name: 'Modal', file: 'modal.ts', kit: 'Dialog', uikit: 'modal' },
  { name: 'Radio group', file: 'radio-group.ts', kit: 'RadioGroup', uikit: 'radio-group' },
  { name: 'Scroll area', file: 'scroll-area.ts', kit: 'ScrollArea', uikit: 'scroll-area' },
  { name: 'Select', file: 'select.ts', kit: 'Select', uikit: 'select' },
  { name: 'Shimmer', file: 'shimmer.ts', kit: null, uikit: 'shimmer' },
  { name: 'Table', file: 'table.ts', kit: null, uikit: 'table' },
  { name: 'Tabs', file: 'tabs.ts', kit: 'Tabs', uikit: 'tabs' },
  { name: 'Toast', file: 'toast.ts', kit: 'ToastProvider', uikit: 'toast' },
  { name: 'Text area', file: 'text-area.ts', kit: 'Field', uikit: 'text-area' },
  { name: 'Text field', file: 'text-field.ts', kit: 'Field, Input', uikit: 'input' },
  { name: 'Tooltip', file: 'tooltip.ts', kit: 'Tooltip, TooltipProvider', uikit: 'tooltip' },
] as const

/** A table of the adapters, on the Table adapter. */
export const TableDemo = <M>(h: Html.H<M>) =>
  DemoPanel(h, {
    id: 'table',
    span: 'full',
    title: 'Table',
    description:
      'Each adapter in src/components/ui: the Effect kit component it wraps and the uikit classes that draw it.',
    children: [
      Table(h, {
        caption: 'The site’s component adapters, their Effect kit components and uikit styles',
        columns: ['Component', 'Adapter', '@effect/ui-kit', '@infonomic/uikit'],
        rows: adapters.map((adapter) => ({
          key: adapter.file,
          heading: adapter.name,
          cells: [
            h.code.children(adapter.file),
            adapter.kit === null ? 'none (markup only)' : h.code.children(adapter.kit),
            h.code.children(adapter.uikit),
          ],
        })),
        footer: `${adapters.length} adapters`,
      }),
    ],
  })

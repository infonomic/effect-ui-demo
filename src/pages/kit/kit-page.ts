import { Schema } from 'effect'
import { Head } from '@effect/ui'
import { Html } from '@effect/ui/html'

import { AccordionDemo } from './demos/accordion-demo.ts'
import { AlertDemo } from './demos/alert-demo.ts'
import { AvatarDemo } from './demos/avatar-demo.ts'
import { BadgeDemo } from './demos/badge-demo.ts'
import { ButtonDemo } from './demos/button-demo.ts'
import { CheckboxDemo } from './demos/checkbox-demo.ts'
import { ChipDemo } from './demos/chip-demo.ts'
import { CodeDemo } from './demos/code-demo.ts'
import { DrawerDemo } from './demos/drawer-demo.ts'
import { DropdownDemo } from './demos/dropdown-demo.ts'
import { InputDemo } from './demos/input-demo.ts'
import { LoadersDemo } from './demos/loaders-demo.ts'
import { ModalDemo } from './demos/modal-demo.ts'
import { RadioGroupDemo } from './demos/radio-group-demo.ts'
import { ScrollAreaDemo } from './demos/scroll-area-demo.ts'
import { SelectDemo } from './demos/select-demo.ts'
import { TableDemo } from './demos/table-demo.ts'
import { TabsDemo } from './demos/tabs-demo.ts'
import { TextAreaDemo } from './demos/text-area-demo.ts'
import { ToastDemo } from './demos/toast-demo.ts'
import { TooltipDemo } from './demos/tooltip-demo.ts'
import { LayOutMasonry } from './lay-out-masonry.ts'

/**
 * The page at `/kit`: one panel per component. Each demo with state is its own
 * component, so the page only lays them out.
 */
export const KitPage = Html.component({
  name: 'KitPage',
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: {},
  head: () => [Head.title('Kit')],
  view: (h) =>
    h.section
      .class('kit-page')
      .attr('aria-labelledby', 'kit-title')
      .children(
        h.header
          .class('kit-header')
          .children(
            h.h1.attr('id', 'kit-title').children('Effect UI kit, Infonomic styles'),
            h.p.children(
              'Headless @effect/ui-kit components, styled by the framework-neutral entries of @infonomic/uikit. No React is bundled.'
            )
          ),
        h.div.class('demo-grid').onMount(LayOutMasonry()).children(
          ButtonDemo(h),
          TabsDemo(h, {}),
          AccordionDemo(h, {}),
          // Forms
          InputDemo(h, {}),
          TextAreaDemo(h, {}),
          CheckboxDemo(h, {}),
          RadioGroupDemo(h, {}),
          SelectDemo(h, {}),
          // Overlays
          ModalDemo(h, {}),
          DrawerDemo(h, {}),
          DropdownDemo(h, {}),
          TooltipDemo(h, {}),
          ToastDemo(h, {}),
          // Display
          BadgeDemo(h),
          ChipDemo(h, {}),
          AvatarDemo(h),
          AlertDemo(h),
          LoadersDemo(h),
          ScrollAreaDemo(h),
          TableDemo(h),
          // Code
          CodeDemo(h, {})
        )
      ),
})

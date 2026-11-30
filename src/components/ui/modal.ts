import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { Dialog } from '@effect/ui-kit'

import { modalClasses } from '@infonomic/uikit/classes/modal'

export interface ModalOptions<Msg> {
  readonly open: boolean
  readonly title: string
  readonly onRequestClose: () => Msg
  readonly body: View.Content<Msg>
  readonly actions: View.Content<Msg>
}

/**
 * An @effect/ui-kit Dialog drawn with @infonomic/uikit's Modal anatomy:
 * backdrop, wrapper, container, header, content and actions. The caller owns
 * `open`; the dialog asks to close on Escape, an outside press or its close
 * button.
 *
 * The wrapper is the kit's `viewport` (it centres the box) and the container
 * is the `popup` (the element with the dialog role). The uikit contract puts
 * the dialog role on the full-viewport wrapper, as Base UI's Popup, but then a
 * press beside the box lands inside the dialog and never counts as outside.
 */
export const Modal = <Msg>(h: Html.H<Msg>, options: ModalOptions<Msg>) =>
  Dialog(h, {
    props: { open: options.open },
    onEmit: {
      RequestedOpen: () => undefined,
      RequestedClose: () => options.onRequestClose(),
      Settled: () => undefined,
    },
    view: (dialog) =>
      h.div(
        dialog
          .portal(h.dialog)
          ?.children(
            dialog.backdrop(h.div.class(modalClasses.backdrop)),
            dialog
              .viewport(h.div.class(modalClasses.wrapper))
              .children(
                dialog
                  .popup(h.div.class(modalClasses.container))
                  .children(
                    h.div
                      .class(`${modalClasses.header} prose`)
                      .children(dialog.title(h.h2).children(options.title)),
                    h.div.class(modalClasses.content).children(options.body),
                    h.div.class(modalClasses.actions).children(options.actions)
                  )
              )
          )
      ),
  })

import './toast.css'

import type { Component, View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { ToastProvider as KitToastProvider, type ToastItem } from '@effect/ui-kit'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { type ToastViewportClassOptions, toastClasses } from '@infonomic/uikit/classes/toast'

import { defined } from './defined.ts'
import { CloseIcon, type IconIntent, IntentIcon } from './intent-icon.ts'

/** The parts the kit's `ToastProvider` hands its view. */
export type ToastProviderParts =
  typeof KitToastProvider extends Component.Headless<
    infer _Props,
    infer _Events,
    infer Parts,
    infer _R,
    infer _Rcv,
    infer _Sh,
    infer _SV,
    infer _Rp,
    infer _K
  >
    ? Parts
    : never

/**
 * The intent a toast's `type` draws with. The kit's `type` is any string: the
 * uikit's four intents pass through, `error` is drawn as `danger`, and any
 * other type as `info`.
 */
export const toastIntent = (type: string | undefined): IconIntent => {
  switch (type) {
    case 'success':
    case 'info':
    case 'warning':
    case 'danger':
      return type
    case 'error':
      return 'danger'
    default:
      return 'info'
  }
}

export interface ToastsOptions<Msg> {
  /** The corner the stack sits in: `bottom-right` when left out. */
  readonly position?: ToastViewportClassOptions['position']
  /** The close button's accessible name: `Close` when left out. */
  readonly closeLabel?: string
  /**
   * Content for a toast's header, beside its close button, such as the time
   * it was posted. Nothing when left out, or when it returns `null`.
   */
  readonly meta?: (toast: ToastItem) => View.Input<Msg>
}

/**
 * Draws the toasts of an @effect/ui-kit `ToastProvider` with the
 * @infonomic/uikit Toast anatomy, laid out as the uikit's React Toast: a
 * header with any `meta` and the close button, the title with its intent
 * icon, then the description. Call it in the provider's view; `Toaster`
 * does.
 */
export const Toasts = <Msg>(
  h: Html.H<Msg>,
  toastProvider: ToastProviderParts,
  options: ToastsOptions<Msg> = {}
) =>
  toastProvider
    .viewport(
      h.div.class(
        `${toastClasses.viewport({ position: options.position ?? 'bottom-right' })} toast-viewport`
      )
    )
    .children(
      toastProvider.toasts.map((toast) => {
        const intent = toastIntent(toast.type)
        return toastProvider.root({ element: h.div.class(toastClasses.root), toast }).children(
          toastProvider.content({ element: h.div.class(toastClasses.content), toast }).children(
            h.div.class(toastClasses.header).children(
              options.meta === undefined ? null : options.meta(toast),
              toastProvider
                .close({
                  element: h.button.class(
                    `${buttonClasses({ intent, variant: 'filled', size: 'sm' })} ${toastClasses.close}`
                  ),
                  toast,
                })
                .attr('aria-label', options.closeLabel ?? 'Close')
                .children(CloseIcon(h))
            ),
            toastProvider
              .title({ element: h.div.class(toastClasses.title), toast })
              .children(IntentIcon(h, intent), toast.title ?? ''),
            toastProvider
              .description({ element: h.div.class(toastClasses.description), toast })
              .children(toast.description ?? '')
          )
        )
      })
    )

export interface ToasterOptions<Msg, C extends View.Children<Msg>> extends ToastsOptions<Msg> {
  readonly key?: string
  /** How many toasts show at once. The kit's default when left out. */
  readonly limit?: number
  /** Milliseconds before a toast closes. The kit's default when left out. */
  readonly timeout?: number
  /**
   * What the toasts sit beside: any component in it can post with
   * `$.send(ToastProvider, ...)`, the kit's `ToastProvider`. Put a
   * `ToasterRelay` here to post from services.
   */
  readonly children: C
}

/**
 * An @effect/ui-kit `ToastProvider` drawn with the @infonomic/uikit Toast
 * anatomy. The kit owns the toasts: their timers, stacking, pausing while
 * the stack is hovered or focused, and Escape. This draws them, in a corner
 * of the page, after `children`.
 */
export const Toaster = <Msg, C extends View.Children<Msg>>(
  h: Html.H<Msg>,
  options: ToasterOptions<Msg, C>
) =>
  KitToastProvider(h, {
    ...defined({ key: options.key }),
    props: defined({ limit: options.limit, timeout: options.timeout }),
    view: (toastProvider) => h.div.children(options.children, Toasts(h, toastProvider, options)),
  })

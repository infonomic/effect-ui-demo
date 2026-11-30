import './style.css'

import { Effect, Layer } from 'effect'
import { Router } from '@effect/ui'
import { BrowserHost, BrowserRouter } from '@effect/ui/html'

import { attachRipple } from '@infonomic/uikit/ripple'

import { AppRoute } from './routes.ts'
import { Clipboard } from './services/clipboard.ts'
import { ColorTheme } from './services/color-theme.ts'
import { Site } from './site.ts'

// One listener draws the uikit's press ripple on every kit button on the site.
attachRipple(document)

const Main = BrowserHost.mount(Site, Router.props(AppRoute), document.getElementById('app')!)

Main.pipe(
  Layer.provide([BrowserRouter.layer({ routes: AppRoute }), ColorTheme.browser, Clipboard.browser]),
  Layer.launch,
  Effect.runFork
)

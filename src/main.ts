import './style.css'

import { Effect, Layer } from 'effect'
import { Router } from '@effect/ui'
import { BrowserHost, BrowserRouter } from '@effect/ui/html'

import { AppRoute } from './routes.ts'
import { Clipboard } from './services/clipboard.ts'
import { ColorTheme } from './services/color-theme.ts'
import { Site } from './site.ts'

const Main = BrowserHost.mount(Site, Router.props(AppRoute), document.getElementById('app')!)

Main.pipe(
  Layer.provide([BrowserRouter.layer({ routes: AppRoute }), ColorTheme.browser, Clipboard.browser]),
  Layer.launch,
  Effect.runFork
)

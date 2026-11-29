import './style.css'

import { Effect, Layer } from 'effect'
import { BrowserHost } from '@effect/ui/html'

import { LocationHash } from './services/location-hash.ts'
import { Site } from './site.ts'

const Main = BrowserHost.mount(Site, {}, document.getElementById('app')!)

Main.pipe(Layer.provide(LocationHash.browser), Layer.launch, Effect.runFork)

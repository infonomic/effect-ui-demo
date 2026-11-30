import { Route } from '@effect/ui'

// Pages build links from these routes, and Site imports the pages, so the
// routes have their own file. Always build URLs with `print`.
export const AppRoute = Route.union({
  Home: Route.make('/'),
  Kit: Route.make('/kit'),
  NotFound: Route.make('/*'),
})
export type AppRoute = typeof AppRoute.Type

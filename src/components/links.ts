import { AppRoute } from '../routes.ts'

export type NavId = 'home' | 'about' | 'kit'

export const navLinks: ReadonlyArray<{
  readonly id: NavId
  readonly label: string
  readonly href: string
}> = [
  { id: 'home', label: 'Home', href: AppRoute.print(AppRoute.Home()) },
  { id: 'about', label: 'About', href: `${AppRoute.print(AppRoute.Home())}#about` },
  { id: 'kit', label: 'UI Kit', href: AppRoute.print(AppRoute.Kit()) },
]

/** The nav entry for a route and its `#hash`, if any. */
export const navIdOf = (route: AppRoute, hash: string): NavId | null =>
  AppRoute.match(route, {
    Home: (): NavId => (hash === '#about' ? 'about' : 'home'),
    Kit: (): NavId => 'kit',
    NotFound: () => null,
  })

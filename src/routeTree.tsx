import { createRouter, createRootRoute, createRoute } from '@tanstack/react-router'
import { RootComponent } from '@/routes/__root'
import { Dashboard } from '@/components/dashboard/Dashboard'
import { StockPage } from '@/pages/StockPage'
import { StrategyPage } from '@/pages/StrategyPage'
import { PortfolioPage } from '@/pages/PortfolioPage'
import { ChatPage } from '@/pages/ChatPage'
import { ScreenerPage } from '@/pages/ScreenerPage'
import { SettingsPage } from '@/pages/SettingsPage'

const rootRoute = createRootRoute({
  component: RootComponent,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
})

const stockRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/stock/$ticker',
  component: StockPage,
})

const strategyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/strategy',
  component: StrategyPage,
})

const portfolioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/portfolio',
  component: PortfolioPage,
})

const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/chat',
  component: ChatPage,
})

const screenerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/screener',
  component: ScreenerPage,
})

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsPage,
})

rootRoute.addChildren([
  indexRoute,
  stockRoute,
  strategyRoute,
  portfolioRoute,
  chatRoute,
  screenerRoute,
  settingsRoute,
])

export const router = createRouter({ routeTree: rootRoute })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

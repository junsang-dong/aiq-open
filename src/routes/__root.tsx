import { Outlet } from '@tanstack/react-router'
import { AppLayout } from '@/components/layout/AppLayout'

export function RootComponent() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  )
}

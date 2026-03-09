import type { ReactNode } from 'react'
import { Link, useRouterState, useNavigate } from '@tanstack/react-router'

const navItems: { to: string; label: string }[] = [
  { to: '/', label: '대시보드' },
  { to: '/strategy', label: '전략 수립' },
  { to: '/portfolio', label: '포트폴리오' },
  { to: '/chat', label: 'AI 채팅' },
  { to: '/screener', label: '시장 스크리너' },
  { to: '/settings', label: '설정' },
]

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen bg-[var(--bg-base)]">
      <aside className="w-56 shrink-0 border-r border-[var(--border)] bg-[var(--bg-elevated)] flex flex-col">
        <div className="p-4 border-b border-[var(--border)]">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-[var(--accent-secondary)]">QuantAI</span>
          </Link>
          <p className="text-xs text-[var(--text-muted)] mt-1">AI 퀀트 투자 에이전트</p>
        </div>
        <nav className="flex-1 p-2 space-y-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.to || (item.to === '/' && pathname === '/')
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => navigate({ to: item.to } as { to: string })}
                className={`w-full text-left block px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-primary)]/20 text-[var(--accent-secondary)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
          <button
            type="button"
            onClick={() => (navigate as (opts: { to: string; params?: { ticker: string } }) => void)({ to: '/stock/$ticker', params: { ticker: 'AAPL' } })}
            className={`w-full text-left block px-3 py-2 rounded-lg text-sm transition-colors ${
              pathname.startsWith('/stock/')
                ? 'bg-[var(--accent-primary)]/20 text-[var(--accent-secondary)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
            }`}
          >
            종목 분석 (AAPL)
          </button>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}

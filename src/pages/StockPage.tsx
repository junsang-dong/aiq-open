import { useParams } from '@tanstack/react-router'

export function StockPage() {
  const params = useParams({ strict: false }) as { ticker?: string }
  const ticker = params.ticker ?? '—'

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        종목 분석 · {ticker}
      </h1>
      <p className="text-sm text-[var(--text-muted)] mt-1">
        기술 차트(TradingView Lightweight Charts), AI 리포트 연동 예정
      </p>
    </div>
  )
}

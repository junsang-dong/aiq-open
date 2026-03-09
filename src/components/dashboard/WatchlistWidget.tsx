export function WatchlistWidget() {
  const placeholderTickers = [
    { symbol: 'AAPL', name: 'Apple Inc.', market: 'US', change: null },
    { symbol: '005930', name: '삼성전자', market: 'KR', change: null },
    { symbol: 'MSFT', name: 'Microsoft', market: 'US', change: null },
  ]

  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
      <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
        관심 종목
      </h2>
      <div className="space-y-3">
        {placeholderTickers.map((ticker) => (
          <div
            key={ticker.symbol}
            className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0"
          >
            <div>
              <span className="font-medium text-[var(--text-primary)]">
                {ticker.symbol}
              </span>
              <span className="text-xs text-[var(--text-muted)] ml-2">
                {ticker.name}
              </span>
            </div>
            <div className="text-sm text-[var(--text-muted)]">
              {ticker.change != null ? `${ticker.change}%` : '—'}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-[var(--text-muted)] mt-3">
        데이터 연동 후 실시간 시세가 표시됩니다.
      </p>
    </div>
  )
}

export function MarketIndices() {
  const indices = [
    { name: 'S&P 500', value: '—', change: null },
    { name: 'NASDAQ', value: '—', change: null },
    { name: 'KOSPI', value: '—', change: null },
    { name: 'KOSDAQ', value: '—', change: null },
    { name: 'USD/KRW', value: '—', change: null },
  ]

  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
      <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
        주요 지수 현황
      </h2>
      <ul className="space-y-2">
        {indices.map((idx) => (
          <li
            key={idx.name}
            className="flex justify-between text-sm"
          >
            <span className="text-[var(--text-muted)]">{idx.name}</span>
            <span className="text-[var(--text-primary)]">
              {idx.value}
              {idx.change != null && (
                <span
                  className={
                    idx.change >= 0 ? 'text-[var(--profit)]' : 'text-[var(--loss)]'
                  }
                >
                  {' '}
                  {idx.change >= 0 ? '+' : ''}
                  {idx.change}%
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-[var(--text-muted)] mt-3">
        Alpha Vantage / 환율 API 연동 예정
      </p>
    </div>
  )
}

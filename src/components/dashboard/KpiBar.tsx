export function KpiBar() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { label: '총 평가액', value: '—', sub: 'KRW' },
        { label: '일간 수익률', value: '—', sub: '%', positive: true },
        { label: '누적 수익률', value: '—', sub: '%' },
        { label: 'MDD', value: '—', sub: '%', positive: false },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4"
        >
          <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
          <p
            className={`text-xl font-semibold mt-1 ${
              item.positive === true
                ? 'text-[var(--profit)]'
                : item.positive === false
                  ? 'text-[var(--loss)]'
                  : 'text-[var(--text-primary)]'
            }`}
          >
            {item.value}
          </p>
          {item.sub && (
            <span className="text-xs text-[var(--text-muted)]">{item.sub}</span>
          )}
        </div>
      ))}
    </div>
  )
}

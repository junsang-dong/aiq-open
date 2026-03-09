export function AiInsightPanel() {
  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
      <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-secondary)]" />
        AI 인사이트
      </h2>
      <p className="text-sm text-[var(--text-muted)]">
        Claude API 연동 후 오늘의 상위 3개 추천 요약이 표시됩니다.
      </p>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] p-3 text-sm text-[var(--text-muted)]"
          >
            인사이트 #{i} (연동 후 표시)
          </div>
        ))}
      </div>
    </div>
  )
}

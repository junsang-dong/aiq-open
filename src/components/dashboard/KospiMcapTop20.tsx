import { useQuery } from '@tanstack/react-query'

export interface KospiMcapRow {
  code: string
  name: string
  close: number
  marcap: number
  stocks: number
}

async function fetchKospiMcapTop20(): Promise<KospiMcapRow[]> {
  const res = await fetch('/api/kospi_mcap_top20')
  if (!res.ok) throw new Error('KOSPI 시가총액 데이터를 불러올 수 없습니다.')
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return Array.isArray(data) ? data : []
}

function formatMarcap(value: number): string {
  const trillions = value / 1_000_000_000_000
  if (trillions >= 1) return `${trillions.toFixed(1)}조`
  const billions = value / 1_000_000_000
  return `${billions.toFixed(0)}억`
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('ko-KR').format(Math.round(value))
}

export function KospiMcapTop20() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['kospi-mcap-top20'],
    queryFn: fetchKospiMcapTop20,
    staleTime: 1000 * 60 * 60, // 1시간 (어제 종가 기준이므로)
  })

  if (isLoading) {
    return (
      <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
        <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
          KOSPI MCap TOP20
        </h2>
        <div className="animate-pulse space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-8 bg-[var(--bg-elevated)] rounded" />
          ))}
        </div>
        <p className="text-xs text-[var(--text-muted)] mt-3">데이터 불러오는 중…</p>
      </div>
    )
  }

  if (error || !data?.length) {
    return (
      <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
        <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
          KOSPI MCap TOP20
        </h2>
        <p className="text-sm text-[var(--text-muted)]">
          {error instanceof Error
            ? error.message
            : '어제 종가 기준 시가총액 상위 20개 종목을 불러오지 못했습니다.'}
        </p>
        <p className="text-xs text-[var(--text-muted)] mt-2">
          로컬에서는 <code className="bg-[var(--bg-elevated)] px-1 rounded">vercel dev</code>로
          API를 실행하거나, Vercel에 배포 후 이용해 주세요.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
      <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
        KOSPI MCap TOP20
      </h2>
      <p className="text-xs text-[var(--text-muted)] mb-3">
        어제 종가 기준 시가총액 상위 20개 기업 (FinanceDataReader)
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--text-muted)] border-b border-[var(--border)]">
              <th className="pb-2 pr-2 font-medium">#</th>
              <th className="pb-2 pr-2 font-medium">종목코드</th>
              <th className="pb-2 pr-2 font-medium">종목명</th>
              <th className="pb-2 pr-2 font-medium text-right">종가</th>
              <th className="pb-2 pr-2 font-medium text-right">시가총액</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={row.code}
                className="border-b border-[var(--border)] last:border-0 text-[var(--text-primary)]"
              >
                <td className="py-2 pr-2 text-[var(--text-muted)]">{i + 1}</td>
                <td className="py-2 pr-2 font-mono">{row.code}</td>
                <td className="py-2 pr-2">{row.name}</td>
                <td className="py-2 pr-2 text-right">{formatPrice(row.close)}</td>
                <td className="py-2 pr-2 text-right font-medium">
                  {formatMarcap(row.marcap)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

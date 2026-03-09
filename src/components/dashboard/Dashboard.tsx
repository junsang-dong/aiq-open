import { KpiBar } from './KpiBar'
import { WatchlistWidget } from './WatchlistWidget'
import { MarketIndices } from './MarketIndices'
import { KospiMcapTop20 } from './KospiMcapTop20'
import { AiInsightPanel } from './AiInsightPanel'

export function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">대시보드</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          포트폴리오 현황과 AI 인사이트를 한눈에 확인하세요.
        </p>
      </header>

      {/* 상단 KPI 바 */}
      <KpiBar />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 관심 종목 위젯 */}
        <section className="lg:col-span-2">
          <WatchlistWidget />
        </section>
        {/* 주요 지수 현황 */}
        <section>
          <MarketIndices />
        </section>
      </div>

      {/* KOSPI 시가총액 상위 20 (주요 지수 현황 아래) */}
      <section>
        <KospiMcapTop20 />
      </section>

      {/* AI 인사이트 패널 */}
      <AiInsightPanel />
    </div>
  )
}

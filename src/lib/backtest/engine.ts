/** 백테스팅 엔진 (CAGR, MDD, Sharpe 등) — 명세서 4.3 */
// Vercel Python Runtime 또는 Node 시뮬레이션 연동 예정

export interface BacktestResult {
  totalReturn: number
  cagr: number
  mdd: number
  sharpeRatio: number
}

export function runBacktest(_params: unknown): BacktestResult {
  return {
    totalReturn: 0,
    cagr: 0,
    mdd: 0,
    sharpeRatio: 0,
  }
}

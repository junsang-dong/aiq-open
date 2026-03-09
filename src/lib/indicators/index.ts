/** 기술 지표 계산 (SMA, RSI, MACD, 볼린저 등) — 명세서 4.2, 4.3 */

export function sma(prices: number[], period: number): number[] {
  const result: number[] = []
  for (let i = 0; i < prices.length; i++) {
    if (i < period - 1) {
      result.push(NaN)
    } else {
      const slice = prices.slice(i - period + 1, i + 1)
      result.push(slice.reduce((a, b) => a + b, 0) / period)
    }
  }
  return result
}

// RSI, MACD, Bollinger 등은 데이터 레이어 연동 후 구현
export const rsi = (_prices: number[], _period?: number) => []
export const macd = (_prices: number[]) => ({ line: [], signal: [], hist: [] })

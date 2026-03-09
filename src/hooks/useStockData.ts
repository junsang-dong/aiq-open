/** 종목 시세·재무 데이터 훅 (명세서 5) — API 연동 후 구현 */
export function useStockData(_ticker: string, _market?: 'US' | 'KR') {
  return { data: null, isLoading: false, error: null }
}

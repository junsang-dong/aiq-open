/** API 클라이언트 (Yahoo Finance, DART, Alpha Vantage) — 명세서 2.1, 5) */

const API_BASE = '/api'

export async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`)
  if (!res.ok) throw new Error(`API ${path}: ${res.status}`)
  return res.json() as Promise<T>
}

// /api/stock, /api/backtest, /api/chat 등 Vercel Functions 연동 예정

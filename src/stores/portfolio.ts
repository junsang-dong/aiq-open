import { create } from 'zustand'

/** 포트폴리오·전략·사용자 설정 등 전역 상태 (명세서 5) */
export interface PortfolioState {
  // placeholder for Phase 2+
}

export const usePortfolioStore = create<PortfolioState>(() => ({}))

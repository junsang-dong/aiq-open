# QuantAI Dashboard — MVP

미국·한국 증시를 위한 AI 퀀트 투자 에이전트 웹 앱 MVP입니다.

## 기술 스택

- **Frontend**: React 18, Vite 5, TypeScript
- **상태/데이터**: Zustand, TanStack Query
- **라우팅**: TanStack Router
- **스타일**: Tailwind CSS (다크 테마)
- **차트**: Recharts, Lightweight Charts (예정)
- **AI**: Claude API 연동 예정 (멀티 에이전트)
- **배포**: Vercel (예정)

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 접속.

- **KOSPI MCap TOP20** 등 API 데이터를 로컬에서 쓰려면 `vercel dev`로 실행하면 프론트와 Python API(`/api/kospi_mcap_top20`)가 함께 동작합니다. (FinanceDataReader 사용, API 키 불필요)

## Vercel 배포

GitHub 저장소 [junsang-dong/aiq-open](https://github.com/junsang-dong/aiq-open)를 Vercel에 연결하면 자동 배포됩니다. 자세한 단계는 **[DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md)**를 참고하세요.

## 빌드

```bash
npm run build
npm run preview   # 프로덕션 미리보기
```

## 프로젝트 구조 (명세서 5 기준)

- `src/components/dashboard/` — KPI, 관심종목, 지수, **KOSPI MCap TOP20**, AI 인사이트 위젯
- `api/` — Vercel Serverless (예: `api/kospi_mcap_top20.py` — FinanceDataReader)
- `src/components/layout/` — 앱 레이아웃, 사이드바
- `src/pages/` — 라우트별 페이지 (종목, 전략, 포트폴리오, 채팅, 스크리너, 설정)
- `src/routes/` — 루트 레이아웃
- `src/stores/` — Zustand 전역 상태
- `src/hooks/` — useStockData 등 커스텀 훅
- `src/lib/agents/` — AI 에이전트 조율 (연동 예정)
- `src/lib/indicators/` — SMA, RSI, MACD 등 기술 지표
- `src/lib/backtest/` — 백테스팅 엔진
- `src/lib/api/` — API 클라이언트

## MVP 이후 단계

1. **데이터 레이어**: Yahoo Finance, FinanceDataReader, DART API 연동
2. **백테스팅**: 전략 템플릿 + 성과 지표 (CAGR, MDD, Sharpe)
3. **AI 에이전트**: Claude API, Tool Use, AI 채팅
4. **포트폴리오**: MVO, Risk Parity, 리스크 분석
5. **인증/DB**: Supabase Auth, PostgreSQL 스키마

---

QuantAI Dashboard MVP v1.0 | 기술명세서 기준

# Vercel 배포 가이드 — QuantAI Dashboard

이 프로젝트는 [Vercel](https://vercel.com)에 배포하면 **프론트엔드(React/Vite)**와 **Python API**(KOSPI MCap TOP20)가 함께 동작합니다.

---

## 1. GitHub 연동 (이미 푸시된 경우)

변경 사항은 이미 다음 저장소에 푸시되어 있습니다.

- **저장소**: https://github.com/junsang-dong/aiq-open

---

## 2. Vercel에서 프로젝트 만들기

1. **Vercel 로그인**  
   https://vercel.com 에서 GitHub 계정으로 로그인합니다.

2. **New Project**  
   대시보드에서 **Add New…** → **Project**를 선택합니다.

3. **Import Git Repository**  
   - **Import Git Repository**에서 `junsang-dong/aiq-open` 저장소를 선택합니다.  
   - 목록에 없으면 **Configure GitHub App**에서 `aiq-open` 저장소 접근을 허용한 뒤 다시 선택합니다.

4. **Project 설정 (그대로 두기)**  
   - **Framework Preset**: Vite (자동 감지됨)  
   - **Root Directory**: 비워 둡니다 (저장소 루트 = 프로젝트 루트)  
   - **Build Command**: `npm run build` (기본값)  
   - **Output Directory**: `dist` (기본값)  
   - **Install Command**: `npm install` (기본값)

5. **Deploy**  
   **Deploy** 버튼을 누르면 빌드 후 자동으로 배포됩니다.

---

## 3. 배포 후 확인

- 배포가 끝나면 **Visit** 링크로 사이트에 접속합니다.  
- 예: `https://aiq-open-xxxx.vercel.app` (프로젝트 이름에 따라 달라짐)
- **대시보드**와 **KOSPI MCap TOP20** 위젯이 정상 동작하는지 확인합니다.  
  (Python API는 같은 도메인의 `/api/kospi_mcap_top20`로 자동 배포됩니다.)

---

## 4. 커스텀 도메인 (선택)

1. Vercel 프로젝트 → **Settings** → **Domains**  
2. 원하는 도메인을 입력하고 안내에 따라 DNS 설정 (CNAME 등)을 하면 됩니다.

---

## 5. 이후 푸시 시 자동 배포

- `main` 브랜치에 `git push`하면 Vercel이 자동으로 다시 빌드·배포합니다.  
- **Production**: `main` 브랜치  
- **Preview**: 다른 브랜치나 PR 생성 시 해당 URL로 미리보기 배포

---

## 6. 환경 변수 (나중에 필요할 때)

- **Claude API**, **DART API** 등 키를 쓸 때:  
  Vercel 프로젝트 → **Settings** → **Environment Variables**에서 추가합니다.  
- 이번 MVP에는 KOSPI TOP20만 사용하므로 **별도 환경 변수 없이** 배포 가능합니다.

---

## 요약

| 단계 | 작업 |
|------|------|
| 1 | https://vercel.com 로그인 |
| 2 | Add New → Project → `junsang-dong/aiq-open` Import |
| 3 | Framework: Vite 유지, Root 비움 → Deploy |
| 4 | 배포된 URL에서 대시보드·KOSPI TOP20 확인 |

문제가 있으면 Vercel 대시보드의 **Deployments** 탭에서 빌드 로그를 확인하면 됩니다.

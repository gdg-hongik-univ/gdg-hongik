# GDG Hongik

GDG Hongik 동아리 서비스 모노레포입니다. 랜딩과 WOWGLE 앱, 공유 패키지를 pnpm workspace로 관리합니다.

## 기술 스택

- TypeScript, React 19, Vite 8, Tailwind CSS 4
- ESLint, Prettier, husky + lint-staged
- Changesets로 패키지별 버전·CHANGELOG·GitHub Release 관리

## 프로젝트 구조

| 경로              | 패키지               | 역할                            |
| ----------------- | -------------------- | ------------------------------- |
| `apps/landing`    | `@gdg/landing`       | React + Vite 랜딩 앱            |
| `apps/wowgle`     | `@gdg/wowgle`        | React + Vite WOWGLE 앱          |
| `packages/ds`     | `@gdg/design-system` | 공유 UI·아이콘·디자인 토큰·폰트 |
| `packages/utils`  | `@gdg/utils`         | 공통 HTTP 요청 유틸리티         |
| `packages/config` | `@gdg/config`        | 공유 ESLint·TypeScript 설정     |

랜딩 앱은 `src/pages`, `components`, `hooks`, `api`, `types`, `utils`, `routes`, `layout`으로 구성됩니다.
WOWGLE은 `src/routes`에서 `/`를 `src/pages/LandingPage.tsx`에 연결합니다. 랜딩 섹션은 `src/components/landing`, 공통 푸터는 `src/components/common`에 둡니다.

ESLint, TypeScript, `@types/node`의 버전 범위는 [pnpm workspace catalog](pnpm-workspace.yaml)에서 관리합니다.

## 설치와 실행

- Node.js 24.x: [.nvmrc](.nvmrc)와 [engines](package.json) 기준
- pnpm 12.14.0: [packageManager](package.json) 기준

```bash
nvm install && nvm use
npm install -g pnpm@12.14.0
pnpm install --frozen-lockfile
pnpm dev
```

## 주요 명령

```bash
pnpm build           # 전체 앱·패키지 빌드
pnpm lint            # 전체 린트 검사
pnpm typecheck       # 앱별 디자인 시스템 브랜드 설정과 전체 TypeScript 타입 검사
pnpm format          # Prettier 포맷 적용
pnpm format:check    # Prettier 포맷 검사
pnpm changeset       # 패키지별 릴리스 변경 기록 작성
pnpm changeset:check # changeset 검사
pnpm test:release    # 릴리스 도구 회귀 검증
```

WOWGLE 개발 서버는 `pnpm --filter @gdg/wowgle dev`로 실행합니다.
특정 패키지는 `pnpm --filter <패키지명> <script>`로 실행합니다.
제품 UI 자동 테스트는 없으며, HTTP 요청 유틸리티 테스트는 `pnpm --filter @gdg/utils test`로 실행합니다.

[루트 ESLint 설정](eslint.config.js)은 전체 JavaScript·TypeScript 파일에 기본 규칙을 적용하고,
랜딩·WOWGLE·디자인 시스템의 TypeScript 파일에 React 규칙을 추가합니다.

커밋 시 pre-commit 훅에서 lint-staged를 실행합니다. 스테이징된 파일에 Prettier를 적용하고,
TypeScript·TSX 파일에는 ESLint도 실행합니다.

## 랜딩 페이지

홈(`/`)의 Learn & Build에서 정규 스터디, 프로젝트 트랙, 파트 탭을 선택하면 해당 상세 페이지(`/study`, `/project-track`, `/part`)로 이동할 수 있습니다.
600px 이상에서는 탭 오른쪽에 ‘자세히 보기’를, 600px 미만에서는 탭 콘텐츠 아래에 활동 이름이 붙은 ‘더보기’를 표시합니다.
세 상세 페이지의 ‘뒤로 가기’와 Learn & Build 제목은 [공통 레이아웃](apps/landing/src/components/common/ActivityDetailLayout.tsx)에서 관리합니다.

## 프로젝트 트랙 데이터

프로젝트 트랙 상세 페이지(`/project-track`)는 [목 데이터](apps/landing/public/project-tracks.json)를 읽습니다.
대표 이미지와 저장소 링크가 준비되지 않았으면 각각 `imageUrl`, `repositories[].url`에 `null`을 넣습니다.
이미지에는 절대 URL이나 JSON 파일 기준 상대 경로를, 저장소 링크에는 절대 URL을 사용합니다.
각 코스 활동은 `id`, `type`(`MISSION`·`PLANNING`·`DEVELOPMENT`), 같은 유형 내의 `displayOrder`, 온라인 여부와 설명을 가집니다.
[조회 함수](apps/landing/src/api/projectTrack.ts)에서 학기를 최신순으로 정렬하고, 활동을 코스 유형과 표시 순서에 맞게 묶습니다.

## 작업 문서

- [AI 작업 안내](AGENTS.md): 공통 작업·검증 규칙과 작업별 문서 안내
- [PR 준비와 리뷰](docs/pr-workflow.md): 작성자·리뷰어 절차와 검증 결과 기록 기준
- [팀 공용 AI 스킬](docs/ai-skills.md): changeset 작성·릴리스 점검·PR 제목과 본문 작성 스킬
- [디자인 시스템](packages/ds/README.md): 토큰·Typography·반응형 구간과 사용법
- [릴리스 워크플로](docs/release-workflow.md): changeset 작성, 버전 PR·릴리스 절차와 GitHub 설정

저장소에는 `gdg-changeset`, `gdg-release-check`, `gdg-pr-description` 세 스킬만 공유합니다.
리팩토링, 검증, 코드 리뷰 등에 쓸 스킬은 각자 만들어 사용하고 커밋하지 않습니다.

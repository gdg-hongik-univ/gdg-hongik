# GDG Hongik

GDG Hongik의 랜딩 페이지와 멤버 활동 플랫폼 WOWGLE을 함께 개발하는 모노레포입니다.
두 앱은 React 19, TypeScript, Vite 8, Tailwind CSS 4를 사용하며 pnpm 워크스페이스에서 공통 패키지를 공유합니다.

## 프로젝트 구조

| 경로                               | 역할                            |
| ---------------------------------- | ------------------------------- |
| [apps/landing](apps/landing)       | GDG Hongik 랜딩 페이지          |
| [apps/wowgle](apps/wowgle)         | 멤버 활동 플랫폼 WOWGLE         |
| [packages/ds](packages/ds)         | 공유 UI·아이콘·디자인 토큰·폰트 |
| [packages/utils](packages/utils)   | 공통 HTTP 요청 유틸리티         |
| [packages/config](packages/config) | ESLint·TypeScript 공통 설정     |

## 설치와 실행

[Node.js 24.x](.nvmrc)와 [pnpm 12.14.0](package.json)을 사용합니다.

```bash
nvm install && nvm use
npm install -g pnpm@12.14.0
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm dev`는 두 앱을 함께 실행합니다. 한 앱만 실행하려면 `pnpm dev:landing` 또는 `pnpm dev:wowgle`을 사용합니다.

## 주요 명령

| 명령                | 용도                |
| ------------------- | ------------------- |
| `pnpm lint`         | 린트 검사           |
| `pnpm typecheck`    | 타입 검사           |
| `pnpm format:check` | 코드 포맷 검사      |
| `pnpm build`        | 전체 앱·패키지 빌드 |

## 관련 문서

- [디자인 시스템](packages/ds/README.md)
- [PR 준비와 리뷰](docs/pr-workflow.md)
- [릴리스 워크플로](docs/release-workflow.md)
- [AI 작업 안내](AGENTS.md) · [팀 공용 AI 스킬](docs/ai-skills.md)

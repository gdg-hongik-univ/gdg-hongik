# @gdg/wowgle

## 0.1.0

### Minor Changes

- [#93](https://github.com/gdg-hongik-univ/gdg-hongik/pull/93) [`70ecd8a`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/70ecd8af02f62f03b38b2ef22e309602fcdda5b5) - WOWGLE의 홈 경로(`/`)에 랜딩 페이지의 기본 구조를 연결했어요. 랜딩 섹션 6개와 공통 푸터를 자리표시자로 배치했어요.

- [#82](https://github.com/gdg-hongik-univ/gdg-hongik/pull/82) [`ccae703`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/ccae70386d498e6818d680066a46dc9ce6524e54) - WOWGLE에 Tailwind CSS v4와 공통 디자인 시스템을 연결해 앱에서 디자인 토큰, 폰트, UI 컴포넌트를 사용할 수 있게 했어요.

- [#77](https://github.com/gdg-hongik-univ/gdg-hongik/pull/77) [`20d24a8`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/20d24a84bbc98e0c0d5c832e3d99f89149fe1b52) - React·TypeScript·Vite 기반의 WOWGLE 앱을 추가하고 워크스페이스 빌드와 타입 검사에 연결했어요.
  랜딩 앱과 React·Vite 버전을 맞추고 공용 ESLint·TypeScript 설정을 사용해요.
  저장소 루트에서 `pnpm --filter @gdg/wowgle dev`로 개발 서버를 실행할 수 있어요.

### Patch Changes

- Updated dependencies [[`0679413`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/06794130bcc5eafd108ecb6f205068b1c29e4734), [`b6ecf65`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/b6ecf659cf977f9c171825c25e5288175daf0a02)]:
  - @gdg/design-system@1.0.0
  - @gdg/utils@0.0.0

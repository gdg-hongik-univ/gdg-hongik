# @gdg/wowgle

## 0.1.0

### Minor Changes

- [#95](https://github.com/gdg-hongik-univ/gdg-hongik/pull/95) [`bf269d0`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/bf269d0982f4ec1a3e069a4071fb7084319f7d18) - WOWGLE에 `Button`과 `SmallButton`을 추가했어요.
  `Button`은 `primary`와 `secondary`, `SmallButton`은 `mono`, `login`, `withIcon`을 지원해요.
  `SmallButton`의 `withIcon`을 사용할 때는 `rightIcon`에 버튼 오른쪽에 표시할 아이콘을 전달해 주세요.
  두 버튼 모두 `disabled`로 비활성화할 수 있어요.

- [#97](https://github.com/gdg-hongik-univ/gdg-hongik/pull/97) [`152ecd8`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/152ecd8abbf90d355bb647f3e9937cd7e072acce) - WOWGLE 랜딩 페이지에 커뮤니티 링크와 파트너 소개, 클릭하거나 드래그할 수 있는 ‘와글 시작하기’ 슬라이더를 추가했어요. 공통 푸터에서 문의처와 서비스 정책을 확인할 수 있어요.

- [#93](https://github.com/gdg-hongik-univ/gdg-hongik/pull/93) [`70ecd8a`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/70ecd8af02f62f03b38b2ef22e309602fcdda5b5) - WOWGLE의 홈 경로(`/`)에 랜딩 페이지의 기본 구조를 연결했어요. 랜딩 섹션 6개와 공통 푸터를 자리표시자로 배치했어요.

- [#95](https://github.com/gdg-hongik-univ/gdg-hongik/pull/95) [`bf269d0`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/bf269d0982f4ec1a3e069a4071fb7084319f7d18) - WOWGLE에 여러 단계의 진행 상황을 보여 주는 `Stepper`와 한 단계의 상태를 표시하는 `StepIndicator`를 추가했어요.
  `Stepper`에는 각 단계의 문구(`label`)와 상태(`state`)를 담은 `steps` 배열을 전달해요.
  첫 단계와 마지막 단계의 긴 문구는 양쪽 경계에서 안쪽으로 한 줄로 표시해요.
  대기 중에는 점 세 개가 차례로 움직여요. 기기에서 모션 감소를 켜면 점이 움직이지 않아요.

- [#82](https://github.com/gdg-hongik-univ/gdg-hongik/pull/82) [`ccae703`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/ccae70386d498e6818d680066a46dc9ce6524e54) - WOWGLE에 Tailwind CSS v4와 공통 디자인 시스템을 연결해 앱에서 디자인 토큰, 폰트, UI 컴포넌트를 사용할 수 있게 했어요.

- [#77](https://github.com/gdg-hongik-univ/gdg-hongik/pull/77) [`20d24a8`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/20d24a84bbc98e0c0d5c832e3d99f89149fe1b52) - React·TypeScript·Vite 기반의 WOWGLE 앱을 추가하고 워크스페이스 빌드와 타입 검사에 연결했어요.
  랜딩 앱과 React·Vite 버전을 맞추고 공용 ESLint·TypeScript 설정을 사용해요.
  저장소 루트에서 `pnpm --filter @gdg/wowgle dev`로 개발 서버를 실행할 수 있어요.

### Patch Changes

- Updated dependencies [[`0679413`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/06794130bcc5eafd108ecb6f205068b1c29e4734), [`b6ecf65`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/b6ecf659cf977f9c171825c25e5288175daf0a02), [`c2c9145`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/c2c91452de9b3946ef27561091ae398b34ba4ff0)]:
  - @gdg/design-system@1.0.0
  - @gdg/utils@0.0.0

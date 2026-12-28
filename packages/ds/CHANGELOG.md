# @gdg/design-system

## 1.0.0

### Major Changes

- [#89](https://github.com/gdg-hongik-univ/gdg-hongik/pull/89) [`0679413`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/06794130bcc5eafd108ecb6f205068b1c29e4734) - 앱별로 GDG·WOW 테마를 선택하고 공통 팔레트를 사용할 수 있어요. ESLint는 앱과 core의 브랜드 모듈 직접 import를 제한해요.
  랜딩 홈과 상세 페이지에 디자인 토큰을 적용하고, `cn`의 글자 크기·색상 충돌을 해결했어요. `GithubIcon`과 `PortfolioIcon`은 `color`를 지원해요.

  `@gdg/wowds`를 `@gdg/design-system`으로 교체하고 CSS는 새 패키지의 `/theme.css`와 `/fonts.css`에서 불러오세요.
  `customConditions`에 `brand-gdg` 또는 `brand-wow` 중 하나만 지정하고 Vite에서 `designSystemResolve`를 사용하세요.

- [#51](https://github.com/gdg-hongik-univ/gdg-hongik/pull/51) [`b6ecf65`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/b6ecf659cf977f9c171825c25e5288175daf0a02) - 색상 토큰 `palette`와 `color`를 HEX 문자열에서 `var(--color-…)` 참조로 전환했어요. 소비 앱에서 `@gdg/design-system/theme.css`를 불러오고 SVG나 인라인 스타일에 토큰을 전달하세요. 실제 색상 값이 필요한 브라우저 코드에서는 `getComputedStyle`로 CSS 변수 값을 읽으세요.

  각 `breakpoint` 구간은 `min` 이상, `max` 미만이에요. 너비를 직접 비교하는 코드는 `width <= max`를 `width < max`로 바꾸고 `max: null`은 상한이 없는 경우로 처리하세요. 공유 Tailwind variant도 같은 경계를 사용해요. 구간별 `grid` 토큰과 상태 색상 단계를 추가했어요.

### Minor Changes

- [#96](https://github.com/gdg-hongik-univ/gdg-hongik/pull/96) [`c2c9145`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/c2c91452de9b3946ef27561091ae398b34ba4ff0) - `YoutubeIcon`에 32px `lg` 크기를 추가하고 랜딩 푸터에 적용했어요.

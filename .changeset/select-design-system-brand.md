---
'@gdg/design-system': major
'@gdg/config': minor
'@gdg/landing': patch
---

앱별로 GDG·WOW 테마를 선택하고 공통 팔레트를 사용할 수 있어요. ESLint는 앱과 core의 브랜드 모듈 직접 import를 제한해요.
랜딩 홈과 상세 페이지에 디자인 토큰을 적용하고, `cn`의 글자 크기·색상 충돌을 해결했어요. `GithubIcon`과 `PortfolioIcon`은 `color`를 지원해요.

`@gdg/wowds`를 `@gdg/design-system`으로 교체하고 CSS는 새 패키지의 `/theme.css`와 `/fonts.css`에서 불러오세요.
`customConditions`에 `brand-gdg` 또는 `brand-wow` 중 하나만 지정하고 Vite에서 `designSystemResolve`를 사용하세요.

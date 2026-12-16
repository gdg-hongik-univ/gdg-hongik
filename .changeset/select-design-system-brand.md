---
'@gdg/design-system': major
'@gdg/config': minor
---

디자인 시스템 패키지 이름을 `@gdg/wowds`에서 `@gdg/design-system`으로 바꾸고, 기존 GDG Hongik 팔레트와 테마를 GDG 브랜드로 분리했어요. 기존 TS import는 `@gdg/design-system`으로, 전역 CSS import는 `@gdg/design-system/theme.css`와 `@gdg/design-system/fonts.css`로 전환하세요.

WOW 브랜드에 Figma의 Core Lime·Blue·Sky Blue, Main Bluescale, Grayscale과 용도별 컬러 매핑을 추가했어요. WOWGLE에서 `palette`와 `color`를 가져올 수 있으며, 상태 색상은 두 브랜드가 공유해요.

앱의 `tsconfig.app.json`에서 `brand-gdg`와 `brand-wow` 중 하나를 지정하세요. `@gdg/design-system/vite`의 `designSystemResolve`가 이 조건을 검증하고 TS와 CSS에 같은 브랜드를 적용해요. `@gdg/config/eslint/react`에 추가한 `designSystemAppConfig`로 앱에서 디자인 시스템 내부 파일을 직접 가져오는 정적·동적 import를 검사할 수 있어요.

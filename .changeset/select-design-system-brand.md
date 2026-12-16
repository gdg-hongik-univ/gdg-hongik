---
'@gdg/design-system': major
'@gdg/config': minor
---

디자인 시스템을 `@gdg/design-system`으로 이전하고 GDG·WOW 테마를 분리했어요. WOW 컬러 토큰과 앱별 브랜드 설정 검증, 내부 경로 import 제한을 추가했어요.

TS는 새 패키지의 루트에서, CSS는 `/theme.css`와 `/fonts.css`에서 가져오세요. 앱의 `tsconfig.app.json`에서 `brand-gdg` 또는 `brand-wow`를 지정하세요.

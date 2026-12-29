# @gdg/design-system

GDG Hongik과 WOWGLE에서 쓰는 디자인 시스템이다. 공통 기능은 `core/`에 두고,
기존 WOWDS의 GDG Hongik 전용 팔레트·테마·컴포넌트·아이콘은 `brands/gdg/`에서 관리한다.

## UI 변경 기준

- 클래스 병합은 기존 `cn`, 아이콘·UI는 `@gdg/design-system`의 공개 export를 우선 사용한다.
- 브랜드별 테마와 전용 팔레트·타이포는 `brands/`, 공통 CSS와 TS 토큰은 `core/`에서 관리한다.
- `Typography`의 크기를 재정의하기 전에 반응형 variant와 기존 예외를 확인한다.
  시각적 크기와 HTML 의미를 구분하고, 제목에는 적절한 `as`를 사용한다.
- 클릭 동작은 키보드로 사용할 수 있는 요소로 구현한다.
  모달은 포커스 이동·복귀와 닫기 동작을 갖춰야 한다.
- 화면·키보드·반응형 검증은 [공통 UI 확인 기준](../../AGENTS.md#ui-변경-시-주의점)을 따른다.

## 앱에서 브랜드 선택

`@gdg`는 워크스페이스의 패키지 스코프이며, 앱이 사용할 브랜드는 아래 조건에서 정한다.

앱의 `package.json`에 `"@gdg/design-system": "workspace:*"`를 추가하고, `tsconfig.app.json`의
`compilerOptions.customConditions`에 `brand-`로 시작하는 조건을 하나만 지정한다.
`pnpm typecheck`와 Vite는 TS와 테마 양쪽에 등록된 브랜드인지 확인하고, 조건이 누락되거나 중복되면 오류를 낸다.
다른 용도의 조건은 함께 지정할 수 있다.

| 앱             | 조건        | 제공 범위                                              |
| -------------- | ----------- | ------------------------------------------------------ |
| `apps/landing` | `brand-gdg` | 공통 기능, GDG 팔레트와 의미 컬러, Tabs, 브랜드 아이콘 |
| `apps/wowgle`  | `brand-wow` | 공통 기능, WOW 팔레트와 의미 컬러, Hero 타이포그래피   |

두 앱 모두 TS에서 `@gdg/design-system`, CSS에서 `@gdg/design-system/theme.css`와 `@gdg/design-system/fonts.css`를 사용한다.
앱의 Vite 설정에서는 `@gdg/design-system/vite`의 `designSystemResolve`에 Vite 기본 조건과
앱의 `customConditions`를 전달한다. TS 모듈은 conditional exports로, 테마 CSS는 Tailwind도 사용하는
Vite 별칭으로 연결한다. [랜딩 Vite 설정](../../apps/landing/vite.config.ts)을 참고한다.

[루트 ESLint 설정](../../eslint.config.js)은 앱 소스에 `@gdg/config/eslint/react`의 `designSystemAppRules`를 적용한다.
이 설정은 디자인 시스템 소스 경로를 직접 가리키는 정적 import와 동적 `import()`를 검사한다.
Vite에서도 `packages/ds/brands/`나 `node_modules/@gdg/design-system/brands/`로 향하는
상대 경로에 패키지의 `exports`를 적용해 내부 브랜드 파일의 직접 import를 차단한다.
`core/`의 TS·TSX 파일에는 `designSystemCoreRules`를 적용한다.
브랜드 의존성을 막기 위해 `brands/` 경로와 `@gdg/design-system` 자체를 정적 import나 동적 `import()`로 가져올 수 없다.

기존 `@gdg/wowds` 및 `/tokens`, `/ui`, `/icon` import는 `@gdg/design-system`으로 전환한다.

### 브랜드 제한 회귀 확인

각 사례를 독립적으로 확인하고 다음 사례를 실행하기 전에 원래 설정과 코드를 복원한다.

- `apps/wowgle/tsconfig.app.json`의 `customConditions`를 `[]` 또는 `["brand-wow", "brand-gdg"]`로 바꾸면 `pnpm typecheck`와 Vite 시작이 실패한다.
- `packages/ds/core/index.ts`에 `void import('../brands/gdg')` 또는 ``void import(`@gdg/design-system`)``를 추가하면 `pnpm lint`가 실패한다.
- `apps/wowgle/src/main.tsx`에 `void import('../../../packages/ds/brands/gdg')`를 추가하면 `pnpm lint`와 `pnpm build`가 실패한다.
- `apps/wowgle/src/index.css` 맨 위에 `@import '../../../packages/ds/brands/gdg/theme.css';`를 추가하면 `pnpm build`가 실패한다.

## 테마와 폰트 로드

각 앱에서 Tailwind v4 빌드 설정을 활성화하고, 전역 스타일(`index.css`) 맨 위에서 테마와 폰트를 import 한다. (Vite 가 woff2 를 번들에 포함)

```css
/* 앱의 src/index.css */
@import 'tailwindcss';
@import '@gdg/design-system/fonts.css';
@import '@gdg/design-system/theme.css';

@layer base {
  body {
    font-family: var(--font-primary);
  }
}
```

> `@font-face` 는 한 번만 등록되면 되므로, 컴포넌트가 아니라 전역 CSS 에서 로드한다.
> `body` 기본 폰트도 여기서 함께 깔아 두면 Typography 로 감싸지 않은 텍스트(input 등)도 커버된다.
> 각 브랜드 테마가 공유 UI와 브랜드 UI의 Tailwind 클래스 소스를 등록한다.

번들된 폰트 (모두 가변폰트 / SIL Open Font License):

| family 토큰          | @font-face family             | 용도        |
| -------------------- | ----------------------------- | ----------- |
| `fontFamily.primary` | `'SUIT Variable'`             | 한글·UI     |
| `fontFamily.title`   | `'Google Sans Flex Variable'` | 영문·타이틀 |
| `fontFamily.code`    | `'Google Sans Code Variable'` | 코드        |

> 한글은 SUIT 가 커버한다. Google Sans Flex/Code 는 영문용.
> 라이선스 원문: [`core/fonts/licenses/`](./core/fonts/licenses)

## 토큰

각 앱은 공통 토큰과 선택한 브랜드의 컬러·타이포 토큰을 함께 사용한다.
브랜드별 `palette.ts`와 `typography.ts`에서 공통 토큰을 가져와 필요한 항목만 확장한다.
각 브랜드의 `index.ts`가 최종 토큰과 그 토큰에 맞는 `Typography`, `cn`을 공개한다.
전용 값은 해당 브랜드의 `theme.css`에 두고 공통 그리드와 폰트는 `core/`에서 그대로 제공한다.

```ts
import {
  breakpoint,
  grid,
  color,
  palette,
  typography,
  fontFamily,
  fontWeight,
  space,
} from '@gdg/design-system'
```

### GDG 컬러 토큰

- GDG 팔레트 값과 의미 토큰의 연결은 **`brands/gdg/theme.css`에서 관리한다.** 컬러의 `@theme static` 선언은 TS·SVG에서만 참조하는 변수도 최종 CSS에 포함한다.
- `palette` : 원시 색상의 CSS 변수 참조. `palette.core.green[500]`, `palette.blue[500]`, `palette.gray[200]`, `palette.status.danger` …
- `color` : 용도별(의미) 토큰. **컴포넌트에서는 가급적 이쪽을 사용.**

```ts
palette.blue[500] // 'var(--color-blue-500)'
color.primary // 'var(--color-primary)'
color.sub // 'var(--color-sub)'
color.outline // 'var(--color-outline)'
color.textBlack // 'var(--color-text-black)'
color.disabled.light // 'var(--color-disabled-light)'
color.hover.blue // 'var(--color-hover-blue)'
color.pressed.blue // 'var(--color-pressed-blue)'
color.status.danger // 'var(--color-status-danger)'
```

```tsx
// Tailwind, SVG, 인라인 스타일은 같은 CSS 변수를 참조한다.
<button className="bg-primary text-text-white border border-outline">확인</button>
<circle fill={palette.blue[500]} />
<span style={{ color: color.primary }}>텍스트</span>
```

GDG의 `palette`와 `color`는 기존 키를 유지하며 CSS 변수 참조를 반환한다.
앱에서 `theme.css`를 반드시 로드해야 하며, HEX가 필요한 색상 계산이나 외부 API에 그대로 전달할 수는 없다.

### WOW 컬러 토큰

[Figma WOW 컬러 가이드](https://www.figma.com/design/SfMObu78y4DwtLwBM7MfvN/5.1-Wow-Platform?node-id=504-5629)의
스와치와 용도별 매핑을 `brands/wow/theme.css`에서 관리한다. `palette.core`는 `lime`, `blue`, `skyBlue`를 제공하며
Main Blue 500은 Core Blue 500에 연결한다. `color`의 키는 GDG와 공유하고 값은 WOW 테마의 팔레트에서 해석한다.

```ts
import { color, palette } from '@gdg/design-system'

palette.core.lime[500] // WOW Core Lime 500
palette.core.skyBlue[100] // WOW Core Sky Blue 100
palette.blue[800] // WOW Main Blue 800
color.primary // WOW Main Blue 500
color.disabled.textBlue // WOW Main Blue 200
```

### 공통 팔레트

두 브랜드는 `palette.gray`의 11단계(50~950), `palette.white`, `palette.black`, `palette.status`를 공유한다.
색상 값은 `core/base.css`에서, CSS 변수 참조는 `core/tokens/color.ts`의 `sharedPalette`에서 관리한다.
각 브랜드의 `palette.ts`는 이 공통 팔레트를 포함하고, 의미 토큰의 매핑은 브랜드별 `theme.css`에 둔다.

### 공통 상태 색상

Status 색상은 [GDG Figma 컬러 가이드](https://www.figma.com/design/TCjm78i5DE0mf8lAVdFRVN/5.0-Renewal?node-id=168-1001)와
[WOW Figma 컬러 가이드](https://www.figma.com/design/SfMObu78y4DwtLwBM7MfvN/5.1-Wow-Platform?node-id=504-5629)의
실제 도형 채움 색상을 따른다. 두 브랜드는 `core/base.css`의 같은 값을 사용한다.
가이드의 HEX 텍스트는 단계마다 같은 값이 적혀 있지만, 실제 값은 아래처럼 다르며 모두 불투명한 색상이다. 단계 번호는 투명도 비율이 아니다.

| 계열        | 밝은 단계    | 중간 단계     | 기본 단계     |
| ----------- | ------------ | ------------- | ------------- |
| Danger      | 5: `#FDEFEC` | 10: `#FCDFD9` | 50: `#DE3412` |
| Warning     | 5: `#FFF3DB` | 10: `#FFE0A3` | 30: `#FFB114` |
| Success     | 5: `#EAF6EC` | 20: `#A9DAB4` | 50: `#228738` |
| Information | 5: `#E7F4FE` | 20: `#9ED2FA` | 60: `#096AB3` |

```tsx
// 단계별 색상은 palette.status와 color.status 양쪽에서 제공한다.
<div className="bg-status-danger-5 border border-status-danger-10 text-status-danger-50">
  오류가 발생했어요.
</div>
<span style={{ backgroundColor: color.status.success5, color: color.status.success50 }}>완료</span>
```

기존 `palette.status.danger`, `color.status.danger`, `bg-status-danger` 등의 이름은 기본 단계의 별칭으로 유지한다.
기본 단계는 Danger 50, Warning 30, Success 50, Information 60이다.

### breakpoint — 반응형 화면 크기

| 이름 | 범위                     | Tailwind variant |
| ---- | ------------------------ | ---------------- |
| XS   | 360px 이상, 600px 미만   | `xs:`            |
| S    | 600px 이상, 768px 미만   | `s:`             |
| M    | 768px 이상, 1024px 미만  | `m:`             |
| L    | 1024px 이상, 1440px 미만 | `l:`             |
| XL   | 1440px 이상, 상한 없음   | `xl:`            |

```ts
breakpoint.xs // { min: 360, max: 600 }
breakpoint.xl // { min: 1440, max: null }
```

`min`은 포함하고 `max`는 포함하지 않는 상한이다. 기존 정수 상한(599/767/1023/1439)을
다음 구간의 시작값(600/768/1024/1440)으로 변경해 소수점 너비에서도 구간이 끊기지 않도록 했다.
JS에서 구간을 비교할 때는 `width >= min && (max === null || width < max)`를 사용한다.

각 variant는 해당 구간에서만 적용된다. 예를 들어 `l:flex`는
1024px 이상 1440px 미만에서만 활성화되며 XL에는 이어지지 않는다.
일반 CSS에서도 `@variant m { ... }`처럼 같은 구간을 재사용할 수 있다.
360px 미만은 이름 있는 variant 없이 기본 스타일로 대응한다.

### grid — 반응형 레이아웃

[Figma 그리드 가이드](https://www.figma.com/design/TCjm78i5DE0mf8lAVdFRVN/5.0-Renewal?node-id=168-738)의 설명을 기준으로 정리했다.
S 여백은 설명의 20px을, M 여백은 실제 그리드·변수와 일치하는 24px을 사용한다.
XL은 1920px을 초과해도 같은 규칙을 유지한다.

| 구간 | 컬럼 수 | 좌우 여백 / 컨테이너 너비 | Gutter |
| ---- | ------- | ------------------------- | ------ |
| XS   | 4       | 여백 16px                 | 16px   |
| S    | 8       | 여백 20px                 | 16px   |
| M    | 8       | 여백 24px                 | 20px   |
| L    | 12      | 여백 28px                 | 20px   |
| XL   | 12      | 중앙 컨테이너 1280px      | 24px   |

XL Admin은 사이드바 250px, 콘텐츠 12컬럼, 콘텐츠 좌우 패딩 48px, Gutter 24px이다.
콘텐츠 너비는 화면 너비에서 사이드바를 뺀 나머지로, 고정값 토큰을 두지 않는다.

값은 `core/base.css`의 `--grid-*` 변수가 원본이며, TS `grid`는 CSS 변수 참조를 제공한다.
`columns`는 단위 없는 컬럼 수이고 나머지 길이는 px 단위다. 토큰 자체가 레이아웃을 자동 적용하지는 않는다.

```tsx
import { grid } from '@gdg/design-system'

// M 그리드의 스타일을 직접 적용하는 예시
<div
  style={{
    display: 'grid',
    gridTemplateColumns: `repeat(${grid.m.columns}, minmax(0, 1fr))`,
    columnGap: grid.m.gutter,
    paddingInline: grid.m.margin,
  }}
/>

// XL Admin 사이드바 너비
<aside style={{ width: grid.xl.admin.sidebarWidth }} />
```

Tailwind에서는 같은 CSS 변수와 구간 variant를 조합한다. 예를 들어 반응형 콘텐츠 컨테이너는:

```tsx
<div
  className="mx-auto w-full px-(--grid-xs-margin) s:px-(--grid-s-margin)
    m:px-(--grid-m-margin) l:px-(--grid-l-margin)
    xl:max-w-(--grid-xl-container-width) xl:px-0"
>
  콘텐츠
</div>
```

### typography — 공통 반응형 스케일과 WOW Hero 1

공통 스케일은 `display1~3`, `title1~2`, `subtitle1~4`, `body1~2`, `caption1~2`다.
각 스타일은 크기·행간·자간을 정의하며, 공통 스케일의 자간은 `-0.015em`이다.

전역 CSS에서 Tailwind와 함께 테마를 import 한다. 공통 스케일은 테마의 CSS 변수를 참조하므로
`Typography`, 인라인 `typography` 스타일, Tailwind `text-*` 클래스 모두 화면 너비에 따라 자동 전환된다.

```css
@import 'tailwindcss';
@import '@gdg/design-system/theme.css';
```

| 타이포                 | Large (L·XL, 1024px 이상) | Medium (S·M, 600–1023px) | Small (XS, 599px 이하) |
| ---------------------- | ------------------------- | ------------------------ | ---------------------- |
| Display 1 / 2 / 3      | 52 / 48 / 44              | 44 / 40 / 36             | 36 / 32 / 30           |
| Title 1 / 2            | 36 / 32                   | 32 / 28                  | 28 / 26                |
| Subtitle 1 / 2 / 3 / 4 | 28 / 24 / 22 / 20         | 24 / 22 / 20 / 18        | 24 / 22 / 20 / 18      |
| Body 1 / 2             | 18 / 16                   | 16 / 14                  | 16 / 14                |
| Caption 1 / 2          | 14 / 12                   | 12 / 10                  | 12 / 10                |

크기 단위는 px. 360px 미만에서도 Small을 유지한다.
공통 스케일에서 Display·Title의 행간은 140%, 나머지는 150%다.
명시적인 `style.fontSize`나 `text-[…]!` 등 크기 재정의는 자동 스케일보다 우선한다.

인라인 스타일은 스케일과 `fontWeight`를 따로 조합한다. (`bold` 700 / `semibold` 600 / `medium` 500)
`fontFamily`와 `fontWeight` 토큰은 `theme.css`의 CSS 변수를 참조하는 문자열이며, 값은 테마에서 관리한다.
Figma 의 `body2.2`(body2 + SemiBold) 같은 변형은 이렇게 표현된다:

```tsx
// body2 + semibold
<span style={{ fontFamily: fontFamily.primary, ...typography.body2, fontWeight: fontWeight.semibold }}>
  텍스트
</span>

// 제목 (영문 family + semibold)
<h1 style={{ fontFamily: fontFamily.title, ...typography.display1, fontWeight: fontWeight.semibold }}>
  제목
</h1>
```

조합이 번거로우면 Typography 컴포넌트로 감싼다:

```tsx
<Typography variant="body2.2">텍스트</Typography>
```

스타일별 사용 가능 굵기 (Figma `.1/.2/.3`):

| 스케일                     | bold(.1) | semibold(.2) | medium(.3) |
| -------------------------- | :------: | :----------: | :--------: |
| Display / Title / WOW Hero |    ✓     |      ✓       |     —      |
| Subtitle / Body / Caption  |    ✓     |      ✓       |     ✓      |

> 위 굵기 표는 한글 기준이다. 영문(`isEn`)은 `.1`이 600, `.2`가 500이며, 피그마의 Caption은 1만 정의되어 있다.
> `isEn`이 참이면 모든 스케일에서 `.1`과 `.2`만 허용한다. KO/EN은 같은 크기와 행간을 사용한다.

[GDG](./brands/gdg/typography.ts)는 [공통 스케일과 굵기](./core/tokens/typography.ts)를 그대로 사용하고,
[WOW](./brands/wow/typography.ts)는 여기에 `hero1`을 추가한다.
스케일을 추가할 때는 `typography`와 `typographyWeights`에 같은 키를 등록한다.
[createTypography](./core/ui/createTypography.tsx)는 이 목록에서 허용할 `variant` 타입과 실제 굵기를 결정한다.
예를 들어 `body2.3`은 한글에서만 유효하고, `display1.3`, `title1.3`, `hero1.3`은 타입 오류다.

#### 브랜드별 클래스 병합

[GDG cn](./brands/gdg/cn.ts)과 [WOW cn](./brands/wow/cn.ts)은
[createCn](./core/ui/createCn.ts)에 각 브랜드의 `typography`를 전달한다.
등록된 스케일만 Tailwind의 글자 크기에 추가한다. 미등록 단계형 이름은 기존 크기와 색을 지우지 않는다.

| 입력                               | GDG 결과                  | WOW 결과                  |
| ---------------------------------- | ------------------------- | ------------------------- |
| `cn('text-primary', 'text-body2')` | `text-primary text-body2` | `text-primary text-body2` |
| `cn('text-body2', 'text-hero1')`   | `text-body2 text-hero1`   | `text-hero1`              |

GDG에서는 `text-hero1`이 문자열에 남아도 대응하는 CSS가 생성되지 않는다.
루트에서 `pnpm typecheck`로 [브랜드별 타입](./tests/typography.test.tsx)을,
`node --test packages/ds/tests/cn.test.mjs`로 [클래스 병합](./tests/cn.test.mjs)을 확인한다.

#### WOW 전용 Hero 1

`brand-wow`에서만 `Typography`의 `hero1.1`(Bold 700)과 `hero1.2`(SemiBold 600),
`typography.hero1`, `text-hero1`을 사용할 수 있다.
[Figma의 하단 제목](https://www.figma.com/design/SfMObu78y4DwtLwBM7MfvN/5.1-Wow-Platform?node-id=506-5761)은
`hero1.1`을 사용한다. 두 스타일 모두 1440px 시안 기준으로 글자 크기 80px, 행간 135%, 자간 `-0.02em`을 사용한다.
Hero 1에는 화면 너비에 따른 별도 규칙이 없다.

## 아이콘

`@gdg/design-system`에서 가져온 `GithubIcon`과 `PortfolioIcon`은 `color`로 색상을 지정할 수 있다.
기본값은 각각 `color.textBlack`과 `palette.gray[300]`이다.
`PortfolioIcon`의 폴더 채움과 테두리에 같은 색상이 적용되며, 내부 선은 `color.textWhite`를 사용한다.

```tsx
<GithubIcon color={color.primary} />
<PortfolioIcon color="currentColor" />
```

GDG 브랜드의 `YoutubeIcon`은 `@gdg/design-system`에서 가져온다. `size="lg"`는 푸터에 사용하는 32px 검정 윤곽 아이콘이고,
`xs`(44px)와 `xl`(56px)은 빨간 원형 아이콘이다. 기본 크기는 `xl`이다.

## 구조

```
packages/ds/
├── core/
│   ├── base.css            # 반응형 구간·그리드·타이포그래피·공통 팔레트
│   ├── fonts.css           # 공통 @font-face
│   ├── fonts/
│   ├── tokens/
│   ├── ui/                 # createTypography, createCn
│   ├── icon/               # ChevronIcon
│   └── index.ts
└── brands/
    ├── gdg/
    │   ├── theme.css       # 공통 테마 + GDG 팔레트와 의미 컬러 매핑
    │   ├── palette.ts
    │   ├── typography.ts   # 공통 스케일과 굵기
    │   ├── cn.ts
    │   ├── ui/             # GDG 팔레트에 의존하는 Tabs
    │   ├── icon/
    │   └── index.ts
    └── wow/
        ├── theme.css       # 공통 테마 + WOW 팔레트·의미 컬러·Hero
        ├── palette.ts
        ├── typography.ts   # 공통 스케일 + WOW 전용 Hero 1
        ├── cn.ts
        └── index.ts
```

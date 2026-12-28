# @gdg/landing

## 0.1.0

### Minor Changes

- [#96](https://github.com/gdg-hongik-univ/gdg-hongik/pull/96) [`c2c9145`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/c2c91452de9b3946ef27561091ae398b34ba4ff0) - 랜딩 홈의 Learn & Build에서 활동별 상세 페이지로 이동할 수 있어요. 상세 페이지의 제목과 상단 여백을 통일하고, XL에서 파트 소개 상자를 커리큘럼 너비에 맞췄어요.

- [#67](https://github.com/gdg-hongik-univ/gdg-hongik/pull/67) [`d6805ea`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/d6805ea73468c497d2027c610d0b9ae7094a958e) - 파트 스터디 상세 페이지(`/part`)를 추가했어요. 학기와 파트를 선택하면 파트 소개, 추천 대상, 파트장과 주차별 활동을 확인할 수 있어요. 현재는 프론트엔드·백엔드·AI 파트의 샘플 데이터를 사용해요.

  대표 이미지를 불러오지 못하면 GDG 로고를 표시하고, 스터디 데이터를 불러오지 못하면 페이지에서 다시 시도할 수 있어요.

- [#54](https://github.com/gdg-hongik-univ/gdg-hongik/pull/54) [`33d8ac8`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/33d8ac81984a4acf055a3f18b4bcf0cbc7a10ff2) - 프로젝트 트랙 상세 페이지(`/project-track`)를 추가했어요. 학기를 선택하면 총괄과 멘토, 프로젝트 목록, 코스별 활동을 확인할 수 있어요. 프로젝트에 대표 이미지와 저장소 링크가 등록되면 카드에서 확인할 수 있어요. 데이터를 불러오지 못하면 페이지에서 다시 시도할 수 있어요.

- [#72](https://github.com/gdg-hongik-univ/gdg-hongik/pull/72) [`64eb1ec`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/64eb1ec9b7375e58e7331305bf990e77139f99e8) - 정규 스터디 상세 페이지(`/study`)를 추가했어요. 학기를 선택하면 스터디 이름, 진행 방식, 멘토를 확인할 수 있고, 소개 링크가 등록된 스터디는 소개 페이지를 열 수 있어요. 목록은 현재 샘플 데이터를 사용하며, 불러오기에 실패하면 페이지에서 다시 시도할 수 있어요.

  정규 스터디와 프로젝트 트랙 상세 페이지에서 모바일 학기 선택을 키보드로 조작할 수 있는 드롭다운을 제공해요. 정규 스터디 목록은 데스크톱에서 멘토와 소개 링크를 같은 열에 정렬하고, 모바일에서는 긴 제목이 태그 옆의 남는 공간을 모두 사용한 뒤 말줄임돼요.

### Patch Changes

- [#80](https://github.com/gdg-hongik-univ/gdg-hongik/pull/80) [`85251ba`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/85251ba9cbc257c3be79ff33f83f0c9793425789) - 헤더와 푸터의 로고 문구에 WOWDS 토큰을 적용해 크기, 굵기, 행간과 자간을 Figma 시안에 맞췄어요.
  상단 배너의 자간과 하단 모집 안내 배너의 제목·버튼 크기를 Figma 시안에 맞췄어요.
  푸터의 정책 링크를 감싸는 요소를 `div`로 렌더링해 HTML 태그 중첩을 수정했어요.

- [#79](https://github.com/gdg-hongik-univ/gdg-hongik/pull/79) [`844a5ef`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/844a5efd4e49bc950a6acb78477c154f78657080) - 랜딩 홈의 제목, 본문, 카드와 모집 안내에 WOWDS의 반응형 Typography와 글자 크기 토큰을 적용했어요.
  XL·L 화면에서 Hero의 검정 제목에 Display 1.2를 적용해 ‘시작’과 ‘성장’을 강조했어요.
  Endless Connections의 제목, 프로필 이름, 말풍선 글자 크기를 Figma 시안에 맞췄어요.

- [#51](https://github.com/gdg-hongik-univ/gdg-hongik/pull/51) [`b6ecf65`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/b6ecf659cf977f9c171825c25e5288175daf0a02) - Endless Connections의 궤도 크기와 배치에 WOWDS 브레이크포인트를 적용해 소수점 너비에서도 구간이 끊기지 않도록 했어요. 타이포그래피 확인용 `/typo-test` 경로를 정리했어요.

- [#73](https://github.com/gdg-hongik-univ/gdg-hongik/pull/73) [`3ddaeb4`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/3ddaeb45f29eb5aed970ce005307b2dc139f33bb) - 모집 안내 모달을 Esc로 닫고, Tab과 Shift+Tab으로 모달 안의 채널 링크를 탐색할 수 있어요. 모달을 닫으면 처음 열었던 버튼으로 포커스가 돌아오고, 스크린 리더에서 모달 제목을 확인할 수 있어요.

- [#89](https://github.com/gdg-hongik-univ/gdg-hongik/pull/89) [`0679413`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/06794130bcc5eafd108ecb6f205068b1c29e4734) - 앱별로 GDG·WOW 테마를 선택하고 공통 팔레트를 사용할 수 있어요. ESLint는 앱과 core의 브랜드 모듈 직접 import를 제한해요.
  랜딩 홈과 상세 페이지에 디자인 토큰을 적용하고, `cn`의 글자 크기·색상 충돌을 해결했어요. `GithubIcon`과 `PortfolioIcon`은 `color`를 지원해요.

  `@gdg/wowds`를 `@gdg/design-system`으로 교체하고 CSS는 새 패키지의 `/theme.css`와 `/fonts.css`에서 불러오세요.
  `customConditions`에 `brand-gdg` 또는 `brand-wow` 중 하나만 지정하고 Vite에서 `designSystemResolve`를 사용하세요.

- [#96](https://github.com/gdg-hongik-univ/gdg-hongik/pull/96) [`c2c9145`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/c2c91452de9b3946ef27561091ae398b34ba4ff0) - `YoutubeIcon`에 32px `lg` 크기를 추가하고 랜딩 푸터에 적용했어요.

- Updated dependencies [[`0679413`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/06794130bcc5eafd108ecb6f205068b1c29e4734), [`b6ecf65`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/b6ecf659cf977f9c171825c25e5288175daf0a02), [`c2c9145`](https://github.com/gdg-hongik-univ/gdg-hongik/commit/c2c91452de9b3946ef27561091ae398b34ba4ff0)]:
  - @gdg/design-system@1.0.0
  - @gdg/utils@0.0.0

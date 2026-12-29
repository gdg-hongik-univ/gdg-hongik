import { Typography as GdgTypography, typography as gdg } from '../brands/gdg'
import { Typography as WowTypography, typography as wow } from '../brands/wow'

void wow.hero1
void (<WowTypography variant="hero1.1" />)
void (<WowTypography variant="hero1.2" />)
void (<GdgTypography variant="subtitle1.3" />)
void (<WowTypography variant="body2.3" />)
void (<GdgTypography variant="caption2.3" />)
void (<GdgTypography variant="body2.2" isEn />)

// @ts-expect-error GDG에는 Hero 토큰이 없다.
void gdg.hero1
// @ts-expect-error GDG에는 Hero 컴포넌트 스타일이 없다.
void (<GdgTypography variant="hero1.1" />)
// @ts-expect-error WOW Hero는 Bold와 SemiBold만 지원한다.
void (<WowTypography variant="hero1.3" />)
// @ts-expect-error 공통 Display에는 Medium이 없다.
void (<GdgTypography variant="display1.3" />)
// @ts-expect-error 공통 Title에는 Medium이 없다.
void (<WowTypography variant="title2.3" />)
// @ts-expect-error 영문 Medium은 .2다.
void (<GdgTypography variant="body2.3" isEn />)

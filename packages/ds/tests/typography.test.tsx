import { Typography as GdgTypography } from '../brands/gdg'
import { Typography as WowTypography } from '../brands/wow'

void (<GdgTypography variant="subtitle1.3" />)
void (<WowTypography variant="body2.3" />)
void (<GdgTypography variant="caption2.3" />)
void (<GdgTypography variant="body2.2" isEn />)

// @ts-expect-error 공통 Display에는 Medium이 없다.
void (<GdgTypography variant="display1.3" />)
// @ts-expect-error 공통 Title에는 Medium이 없다.
void (<WowTypography variant="title2.3" />)
// @ts-expect-error 영문 Medium은 .2다.
void (<GdgTypography variant="body2.3" isEn />)

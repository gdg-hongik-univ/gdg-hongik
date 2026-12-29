import { createTypography } from '../../core/ui/createTypography'
import { typography, typographyWeights } from './typography'

export * from '../../core'
export { color } from '../../core/tokens/color'
export { palette } from './palette'
export { typography }
export { cn } from './cn'
export * from './icon'
export * from './ui/tabs'

export const Typography = createTypography(typography, typographyWeights)

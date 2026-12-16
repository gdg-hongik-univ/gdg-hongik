import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { typography } from '../../tokens/typography'

// text-body2 같은 타이포 토큰을 글자색과 구분한다.
const twMerge = extendTailwindMerge({ extend: { theme: { text: Object.keys(typography) } } })

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

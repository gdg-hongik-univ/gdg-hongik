import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// 등록되지 않은 단계형 이름이 기본 text-color 그룹에서 기존 글자색까지 지우지 않게 한다.
const isTextColor = (value: string) => !/^[a-z]+\d+$/.test(value)

export function createCn(typography: Record<string, { fontSize: string }>) {
  const twMerge = extendTailwindMerge({
    extend: { theme: { text: Object.keys(typography) } },
    override: { classGroups: { 'text-color': [{ text: [isTextColor] }] } },
  })

  return function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
  }
}

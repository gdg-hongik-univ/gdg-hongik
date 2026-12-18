import type { PartStudy, PartType } from '../../types/partStudy'

export type PartName = 'FRONTEND' | 'BACKEND' | 'AI'

const PART_NAMES: Record<PartType, PartName> = {
  BACKEND: 'BACKEND',
  FRONTEND: 'FRONTEND',
  AI: 'AI',
  프론트엔드: 'FRONTEND',
  백엔드: 'BACKEND',
  인공지능: 'AI',
}

export const getPartName = (partType: PartType): PartName => PART_NAMES[partType]

export function getSemesterLabel({ semester }: PartStudy) {
  return `${semester.academicYear}-${semester.semesterType === 'FIRST' ? 1 : 2}`
}

import type { PartStudyData } from '../types/partStudy'
import { api } from './client'

const PART_STUDY_URL = 'part-study.json'
const PART_TYPES: readonly unknown[] = [
  'BACKEND',
  'FRONTEND',
  'AI',
  '백엔드',
  '프론트엔드',
  '인공지능',
]
const SEMESTER_TYPES: readonly unknown[] = ['FIRST', 'SECOND']

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

const isPartStudyData = (data: unknown): data is PartStudyData =>
  Array.isArray(data) &&
  data.every(
    (part) =>
      isRecord(part) &&
      Number.isInteger(part.partId) &&
      PART_TYPES.includes(part.partType) &&
      isRecord(part.semester) &&
      Number.isInteger(part.semester.academicYear) &&
      SEMESTER_TYPES.includes(part.semester.semesterType) &&
      typeof part.thumbnailUrl === 'string' &&
      typeof part.leadName === 'string' &&
      isStringArray(part.introductions) &&
      isStringArray(part.recommendations) &&
      Array.isArray(part.partSessions) &&
      part.partSessions.every(
        (session) =>
          isRecord(session) &&
          Number.isInteger(session.partSessionId) &&
          Number.isInteger(session.position) &&
          typeof session.title === 'string' &&
          typeof session.description === 'string' &&
          typeof session.isHighlighted === 'boolean' &&
          Number.isInteger(session.partId),
      ),
  )

export async function getPartStudy(signal?: AbortSignal): Promise<PartStudyData> {
  const data = await api.get<unknown>(PART_STUDY_URL, { signal })
  if (!isPartStudyData(data)) {
    throw new Error('파트 스터디 응답 형식이 올바르지 않습니다.')
  }

  return data
}

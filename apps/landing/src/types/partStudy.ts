export type PartName = 'BACKEND' | 'FRONTEND' | 'AI'
export type PartType = PartName | '백엔드' | '프론트엔드' | '인공지능'

export type SemesterType = 'FIRST' | 'SECOND'

export interface PartStudySession {
  partSessionId: number
  position: number
  title: string
  description: string
  isHighlighted: boolean
  partId: number
}

export interface PartStudy {
  partId: number
  partType: PartType
  semester: {
    academicYear: number
    semesterType: SemesterType
  }
  thumbnailUrl: string
  leadName: string
  introductions: string[]
  recommendations: string[]
  partSessions: PartStudySession[]
}

export type PartStudyData = PartStudy[]

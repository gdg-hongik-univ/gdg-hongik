import { serverApi } from './serverClient'

export interface CommunityStatistics {
  totalMemberCount: number
  totalProjectCount: number
  totalSeminarCount: number
}

export function isCommunityStatistics(data: unknown): data is CommunityStatistics {
  if (typeof data !== 'object' || data === null) return false

  const statistics = data as Record<string, unknown>
  return ['totalMemberCount', 'totalProjectCount', 'totalSeminarCount'].every((key) => {
    const value = statistics[key]
    return typeof value === 'number' && Number.isInteger(value) && value >= 0
  })
}

export async function getCommunityStatistics(signal?: AbortSignal): Promise<CommunityStatistics> {
  const data = await serverApi.get<unknown>('/community-statistics', { signal })

  if (!isCommunityStatistics(data)) {
    throw new Error('커뮤니티 통계 응답 형식이 올바르지 않습니다.')
  }

  return data
}

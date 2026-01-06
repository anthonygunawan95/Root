import { META_GRAPH_BASE_URL } from './constants'
import { MetaDemographicMap, MetaDemographicResultItem, MetaFollowerInsightsResult, MetaInsightsResult } from './types'

const fetchMetaInsights = async (igUserId: string, accessToken: string, breakdown: string): Promise<MetaInsightsResult[]> => {
  const params = new URLSearchParams({
    metric: 'follower_demographics',
    period: 'lifetime',
    metric_type: 'total_value',
    breakdown,
    access_token: accessToken,
  })

  const res = await fetch(
    `${META_GRAPH_BASE_URL}/${igUserId}/insights?${params.toString()}`
  )

  if (!res.ok) {
    throw new Error(`Meta insights failed: ${res.status}`)
  }

  const json = await res.json()
  const results: MetaDemographicResultItem[] = json?.data?.[0]?.total_value?.breakdowns?.[0]?.results ?? []

  return results.map((item: any) => {
    const segment = item.dimension_values?.[0]
    let formattedSegment = segment

    switch (segment) {
      case 'F':
        formattedSegment = 'Female'
        break

      case 'M':
        formattedSegment = 'Male'
        break

      case 'U':
        formattedSegment = 'Unsure'
    }

    return {
      segment: formattedSegment,
      followers: item.value,
    }
  })
}

export const fetchMetaFollowerInsights = async (
  igUserId: string,
  accessToken: string,
): Promise<MetaFollowerInsightsResult | undefined> => {
  try {
    const [age, gender, city] = await Promise.all([
      fetchMetaInsights(igUserId, accessToken, 'age'),
      fetchMetaInsights(igUserId, accessToken, 'gender'),
      fetchMetaInsights(igUserId, accessToken, 'city'),
    ])

    return {
      age,
      gender,
      city,
    }
  } catch (error) {
    console.error('[fetchMetaFollowerInsights]', error)
    throw error
  }
}

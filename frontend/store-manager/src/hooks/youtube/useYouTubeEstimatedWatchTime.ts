import { fetchYouTubeAnalytics } from '@/integrations/youtube/analytics/analytics'
import { useGoogleState } from '@/state'
import { useEffect, useState } from 'react'
import { UseYouTubeAnalyticsParams } from './types'

export type AudienceRow = {
  ageGroup?: string
  gender?: string
  percentage?: number
}

export function useYouTubeEstimatedWatchTime({
  startDate,
  endDate,
}: UseYouTubeAnalyticsParams) {
  const { googleAccessToken } = useGoogleState()
  const [data, setData] = useState<number>(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!googleAccessToken && !startDate && !endDate) return

    const fetchAudience = async () => {
      setLoading(true)
      setError(null)

      if (!googleAccessToken) {
        throw new Error('Empty Google access token.')
      }

      try {
        const res = await fetchYouTubeAnalytics({
          accessToken: googleAccessToken,
          startDate,
          endDate,
          query: {
            metrics: 'estimatedMinutesWatched',
          }
        })

        if (!res) {
          throw new Error('response is empty')
        }

        const value = res.rows?.[0]?.[0]
        setData(value ? Number(value) : 0)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchAudience()
  }, [googleAccessToken, startDate, endDate])

  return {
    data,
    loading,
    error,
  }
}

import { fetchYouTubeAnalytics } from '@/integrations/youtube/analytics/analytics'
import { useGoogleState } from '@/state'
import { useEffect, useState } from 'react'
import { UseYouTubeAnalyticsParams, ViewsByCountryResult } from './types'

export function useYouTubeViewsByCountry({
  startDate,
  endDate,
}: UseYouTubeAnalyticsParams) {
  const { googleAccessToken } = useGoogleState()
  const [data, setData] = useState<ViewsByCountryResult[]>([])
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
            metrics: 'views',
            dimensions: 'country',
          }
        })

        if (!res) {
          throw new Error('response is empty')
        }

        const rows = res.rows ?? []
        const headers = res.columnHeaders.map((h) => h.name)

        const parsed: ViewsByCountryResult[] = rows.map((row) => {
          const result: Record<string, any> = {}

          headers.forEach((key, index) => {
            if (key === "views") {
              result.views = Number(row[index])
            } else {
              result[key] = row[index] as string
            }
          })

          return result as ViewsByCountryResult
        })

        const totalViews = parsed.reduce(
          (sum, row) => sum + row.views,
          0
        )

        const parsedWithShare = parsed.map((row) => ({
          ...row,
          share: row.views / totalViews,
        }))

        setData(parsedWithShare)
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

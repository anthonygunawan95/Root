import { useEffect, useState } from 'react'
import { useMetaState } from '@/state/meta/useMetaState'
import { MetaAudienceRow, MetaFollowerInsightsResult, MetaIGProfile, MetaInsightData } from '@/integrations/meta/types'
import { fetchMetaIGProfile } from '@/integrations/meta/fields'
import { fetchMetaFollowerInsights } from '@/integrations/meta/insights'

export const useMetaInsights = (igUserId: string) => {
  const { metaInputToken: accessToken } = useMetaState()
  const [data, setData] = useState<MetaFollowerInsightsResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!accessToken) return
    if (!igUserId) return

    let cancelled = false

    setLoading(true)
    setError(null)

    const fetchInsights = async () => {
      try {
        if (!cancelled) {
          const response = await fetchMetaFollowerInsights(igUserId, accessToken)
          if (response) {
            setData(response)
          }
        }
      } catch (error) {
        if (!cancelled) {
          setError(error as Error)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchInsights()

    return () => {
      cancelled = true
    }
  }, [accessToken, igUserId])

  return { data, loading, error }
}
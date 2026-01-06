import { useEffect, useState } from 'react'
import { useMetaState } from '@/state/meta/useMetaState'
import { MetaIGProfile } from '@/integrations/meta/types'
import { fetchMetaIGProfile } from '@/integrations/meta/fields'

export const useMetaIGProfile = (igUserId: string) => {
  const { metaInputToken: accessToken } = useMetaState()
  const [data, setData] = useState<MetaIGProfile | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!accessToken) return
    if (!igUserId) return

    let cancelled = false

    setLoading(true)
    setError(null)

    const fetchIGProfile = async () => {
      try {
        if (!cancelled) {
          const response = await fetchMetaIGProfile(igUserId, accessToken)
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

    fetchIGProfile()

    return () => {
      cancelled = true
    }
  }, [accessToken, igUserId])

  return { data, loading, error }
}
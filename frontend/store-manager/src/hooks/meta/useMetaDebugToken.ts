import { useEffect, useState } from 'react'
import { useMetaState } from '@/state/meta/useMetaState'
import { MetaDebugTokenData, MetaIGProfile } from '@/integrations/meta/types'
import { fetchMetaIGProfile } from '@/integrations/meta/fields'
import { fetchMetaDebugToken } from '@/integrations/meta/auth'

export const useMetaDebugToken = () => {
  const { metaInputToken: accessToken } = useMetaState()
  const [data, setData] = useState<MetaDebugTokenData | null>(null)
  const [igUserId, setIgUserId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!accessToken) return

    let cancelled = false

    setLoading(true)
    setError(null)

    const fetchToken = async () => {
      try {
        if (!cancelled) {
          const response = await fetchMetaDebugToken(accessToken)
          if (response) {
            setData(response)
            
            const igUserId = response.authorized_ids?.active_ig_user_id
            if (igUserId) {
              setIgUserId(igUserId)
            }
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

    fetchToken()

    return () => {
      cancelled = true
    }
  }, [accessToken])

  return { igUserId, loading, error }

}
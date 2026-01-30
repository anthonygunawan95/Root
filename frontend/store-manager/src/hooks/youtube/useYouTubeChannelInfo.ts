import { useEffect, useState } from 'react'
import { fetchMyChannelInfo, YouTubeChannelInfo } from '@/integrations/youtube/data/channel'
import { useGoogleState } from '@/state'

export const useYouTubeChannelInfo = () => {
  const { googleAccessToken: accessToken } = useGoogleState()
  const [data, setData] = useState<YouTubeChannelInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!accessToken) return

    let cancelled = false

    setLoading(true)
    setError(null)

    const fetchChannelInfo = async () => {
      try {
        if (!cancelled) {
          const response = await fetchMyChannelInfo(accessToken)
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

    fetchChannelInfo()

    return () => {
      cancelled = true
    }
  }, [accessToken])

  return { data, loading, error }

}
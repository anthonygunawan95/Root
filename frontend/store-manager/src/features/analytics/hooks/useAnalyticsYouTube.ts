import { UseYouTubeAnalyticsParams } from '@/hooks/youtube/types'
import { useYouTubeAudience } from '@/hooks/youtube/useYouTubeAudience'
import { useYouTubeChannelInfo } from '@/hooks/youtube/useYouTubeChannelInfo'
import { useYouTubeEstimatedWatchTime } from '@/hooks/youtube/useYouTubeEstimatedWatchTime'
import { useYouTubeViewsByCountry } from '@/hooks/youtube/useYouTubeViewsByCountry'
import { useYouTubeViewsByVideo } from '@/hooks/youtube/useYouTubeViewsByVideo'
import { useMemo } from 'react'

export const useAnalyticsYouTube = (props: UseYouTubeAnalyticsParams) => {
  const {
    data: channelInfoData,
    loading: channelInfoLoading,
    error: channelInfoError,
  } = useYouTubeChannelInfo()

  const {
    data: viewsByVideoData,
    loading: viewsByVideoLoading,
    error: viewsByVideoError,
  } = useYouTubeViewsByVideo(props)

  const {
    data: viewsByCountryData,
    loading: viewsByCountryLoading,
    error: viewsByCountryError,
  } = useYouTubeViewsByCountry(props)

  const {
    data: viewPercentageByAudienceData,
    loading: viewPercentageByAudienceLoading,
    error: viewPercentageByAudienceError,
  } = useYouTubeAudience(props)

  const {
    data: minutesWatch
  } = useYouTubeEstimatedWatchTime(props)
  const formatWatchTime = (minutes: number) => {
    if (minutes === 0) {
      return '0'
    }
    
    if (minutes < 60) {
      return `${minutes} minutes`
    }

    const hours = Math.floor(minutes / 60)
    return `${hours} hrs`
  }

  const insightsLoading = useMemo(() => {
    return viewsByVideoLoading || viewsByCountryLoading || viewPercentageByAudienceLoading
  }, [viewsByVideoLoading, viewsByCountryLoading, viewPercentageByAudienceLoading])

  return {
    channelInfo: {
      data: channelInfoData,
      loading: channelInfoLoading,
      error: channelInfoError,
    },
    watchTime: formatWatchTime(minutesWatch),
    insights: {
      loading: insightsLoading,
      viewsByCountry: viewsByCountryData,
      viewsByVideo: viewsByVideoData,
      viewPercentageByAudience: viewPercentageByAudienceData,
    }
  }
}

/**
 * insights: {
 *  viewsByAudience: []
 * }
 */
import { IMAGE_UPLOAD_SHORTCUT_KEY } from '@/components/tiptap-ui/image-upload-button'
import { useMetaIGProfile } from '@/hooks/meta/useMetaIGProfile'
import { useMetaInsights } from '@/hooks/meta/useMetaInsights'

export const useAnalyticsMeta = (igUserId: string) => {
  const {
    data: igProfileData,
    loading: igProfileLoading,
    error: igProfileError,
  } = useMetaIGProfile(igUserId)

  const {
    data: insightsData,
    loading: insightsLoading,
    error: insightsError,
  } = useMetaInsights(igUserId)

  return {
    igProfile: {
      data: igProfileData,
      loading: igProfileLoading,
      error: igProfileError,
    },
    insights: {
      data: insightsData,
      loading: insightsLoading,
      error: insightsError,
    }
  }
}
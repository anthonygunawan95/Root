import { useStore } from '@/state'
import { Store_Stores } from '@/queries/generated/graphql'

import LoadingStore from './LoadingStore'
import ThemeOne from './ThemeOne'
import { ThemeTwo } from './ThemeTwo'
import { useEffect } from 'react'
import { useTracking } from '@/state/analytics/useTracking'
import { useParams } from 'react-router-dom'
import { SocialLinksPopup } from './SocialLinksPopup'
import { tracker } from '@/utils/tracker'

export const StorePage = () => {
  const { store, storeLoading } = useStore()
  const themeId = store?.themeID

  // track store view
  const { slug } = useParams()
  const { trackStoreView } = useTracking()
  useEffect(() => {
    const track = async (slug: string) => {
      await trackStoreView(slug)
    }

    // track store view
    if (slug) {
      track(slug)
      tracker.track("Page View", { "creator_slug": slug,"theme_id": themeId })
    }
  }, [slug])

  const renderStore = () => {
    if (themeId == 1) {
      return <ThemeOne store={store as Store_Stores} />
    }

    if (themeId == 2) {
      return <ThemeTwo store={store as Store_Stores} />
    }
  }

  if (storeLoading) {
    return <LoadingStore />
  }

  return (
    <>
      {renderStore()}
      <SocialLinksPopup />
    </>
  )
}

import { useStore } from '@/state'
import { Store_Stores } from '@/queries/generated/graphql'

import LoadingStore from './LoadingStore'
import ThemeOne from './ThemeOne'
import { ThemeTwo } from './ThemeTwo'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { SocialLinksPopup } from './SocialLinksPopup'
import { tracker } from '@/utils/tracker'
import { ThemeFive } from './ThemeFive'

export const StorePage = () => {
  const { store, storeLoading } = useStore()
  const themeId = store?.themeID

  // track store view
  const { slug } = useParams()
  useEffect(() => {
    // track store view only when both slug and themeId are available
    if (slug && themeId && !storeLoading) {
      tracker.track('Page View', { creator_slug: slug, theme_id: themeId })
    }
  }, [slug, themeId, storeLoading])

  const renderStore = () => {
    if (themeId == 1) {
      return <ThemeOne store={store as Store_Stores} />
    }

    if (themeId == 2) {
      return <ThemeTwo store={store as Store_Stores} />
    }

    if (themeId == 5) {
      return <ThemeFive store={store as Store_Stores} />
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

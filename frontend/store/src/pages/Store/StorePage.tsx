import { useStore, useStoreState } from '@/state'
import {
  Store_Stores,
  useGetReferralCodeQuery,
} from '@/queries/generated/graphql'

import LoadingStore from './LoadingStore'
import ThemeOne from './ThemeOne'
import { ThemeTwo } from './ThemeTwo'
import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { SocialLinksPopup } from './SocialLinksPopup'
import { tracker } from '@/utils/tracker'
import { ThemeFive } from './ThemeFive'
import { SEOHead } from '@/components/SEOHead'
import { ThemeFour } from './themes/4/ThemeFour'
import { ThemeThree } from './themes/3/ThemeThree'
import NotFound from '../NotFound'

export const StorePage = () => {
  const { store, storeLoading } = useStore()
  const themeId = store?.themeID
  const { setReferralCode, selectedProduct, setSelectedProduct } =
    useStoreState()

  // Android back button hijacking
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      // If selectedProduct is not null, prevent default back behavior and clear selectedProduct
      if (selectedProduct) {
        event.preventDefault()
        setSelectedProduct(null)
        // Push current state to prevent actual navigation
        window.history.pushState(null, '', window.location.href)
      }
      // If selectedProduct is null, allow normal back behavior (do nothing)
    }

    // Add event listener
    window.addEventListener('popstate', handlePopState)

    // Push initial state to enable back button detection
    window.history.pushState(null, '', window.location.href)

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [selectedProduct, setSelectedProduct])

  // get referral code
  console.log('selectedProduct: ', selectedProduct)
  const location = useLocation()
  const { data } = useGetReferralCodeQuery({
    variables: {
      slug: location.pathname.split('/')[1],
    },
  })
  useEffect(() => {
    if (data?.referralCodeByStoreSlug) {
      setReferralCode(data.referralCodeByStoreSlug)
    }
  }, [data])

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

    if (themeId == 3) {
      return <ThemeThree />
    }

    if (themeId == 4) {
      return <ThemeFour />
    }

    if (themeId == 5) {
      return <ThemeFive store={store as Store_Stores} />
    }
  }

  if (!store && !storeLoading) {
    return <NotFound />
  }

  if (storeLoading) {
    return <LoadingStore />
  }

  return (
    <>
      <SEOHead
        title={`${store?.name} - Root Creator Store`}
        description={store?.description || ''}
        image={store?.user?.user_profile?.avatarURL || ''}
        url={`https://store.rootnow.online/${slug}`}
      />
      {renderStore()}
      <SocialLinksPopup />
    </>
  )
}

/**
 * TODO: Remove this page if accessToken already provided by clerk
 */

import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ROUTES } from '@/constants/routes'
import { useGoogleState } from '@/state'
import { useMetaState } from '@/state/meta/useMetaState'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const OauthCallbackPage = () => {
  const navigate = useNavigate()
  const { setGoogleAccessToken } = useGoogleState()
  const { setMetaInputToken } = useMetaState()

  useEffect(() => {
    let cancelled = false

    const path = window.location.pathname
    const params = new URLSearchParams(
      window.location.hash.substring(1)
    )

    const accessToken = params.get('access_token')
    const expiresIn = Number(params.get('expires_in'))

    const saveAccessToken = async () => {
      if (path.includes('/oauth/meta')) {
        setMetaInputToken(accessToken)
      }

      if (path.includes('/oauth/google')) {
        setGoogleAccessToken(accessToken)
      }
      
      if (accessToken) {
        window.history.replaceState({}, document.title, '/analytics')
        navigate(ROUTES.ANALYTICS)
      }
    }

    saveAccessToken()

    return () => {
      cancelled = true
    }
  }, [])

  return <LoadingSpinner />
}
import { Outlet, useNavigate } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { useAuth } from '@clerk/clerk-react'
import { useEffect, useState } from 'react'
import { useWhoami } from '@/hooks/auth/useWhoami'
import { ROUTES } from '@/constants/routes'
import { useAuthState } from '@/state'
import Lottie from 'lottie-react'
import LoadingAnimation from '../../public/loading.json'
import { classNames } from '@setia/ui'

export const Layout = () => {
  const { getToken } = useAuth()
  const [tokenLoading, setTokenLoading] = useState(true)
  const [tokenError, setTokenError] = useState(null)

  useEffect(() => {
    async function fetchProtectedData() {
      try {
        // Get the JWT token from Clerk
        const token = await getToken()

        if (!token) {
          // not authenticated, redirect to sign in page
          navigate(ROUTES.SIGN_IN)
          return
        }
      } catch (err: any) {
        console.log('err', err)
        setTokenError(err.message)
      } finally {
        setTokenLoading(false)
      }
    }

    fetchProtectedData()
  }, [getToken])

  // whoami
  const navigate = useNavigate()
  const { setUserID } = useAuthState()
  const { data, loading, error } = useWhoami()
  const [checkDataLoading, setCheckDataLoading] = useState(true)
  useEffect(() => {
    if (!data) return

    if (data) {
      setUserID(data.whoami.id)
      setCheckDataLoading(false)
    }

    // if user's info not complete, navigate to onboarding page
    if (!data?.whoami.onboarded) {
      navigate(ROUTES.ONBOARDING_STORE)
    }
  }, [data])

  // clerk auth
  const { isSignedIn, isLoaded } = useAuth()
  useEffect(() => {
    if (!isLoaded) return
    if (!isSignedIn) {
      navigate(ROUTES.SIGN_IN)
    }
  }, [isSignedIn, isLoaded])

  const pathname = window.location.pathname
  const isOnboarding = pathname.startsWith('/onboarding')

  if (tokenLoading || loading || checkDataLoading)
    return (
      <div className="fixed inset-0 h-screen w-screen flex items-center justify-center bg-white">
        <Lottie
          animationData={LoadingAnimation}
          loop={true}
          autoplay={true}
          className="!max-w-[600px]"
        />
      </div>
    )

  if (tokenError) return <p>Error: {tokenError}</p>

  return (
    <div className="flex h-screen bg-primary">
      <Sidebar />
      <div
        className={classNames('bg-primary w-full p-3', isOnboarding && 'p-0')}
      >
        <div className="bg-white rounded-3xl h-full overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

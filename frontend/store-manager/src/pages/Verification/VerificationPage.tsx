import { LoadingSpinner } from '@/components/LoadingSpinner'
import { useProviderData } from '@/features/verification/hooks/useProviderData'
import { GOOGLE_ADDITIONAL_SCOPES } from '@/integrations/google/constants'
import { META_ADDITIONAL_SCOPES } from '@/integrations/meta/constants'
import { ProviderDataPlatform } from '@/integrations/providerData/types'
import { useClerkState } from '@/state/clerk'
import { useUser, UserProfile } from '@clerk/clerk-react'
import { useEffect, useRef } from 'react'

export const VerificationPage = () => {
  const { setClerkVerifiedProvidersState, clerkVerifiedProvidersState } = useClerkState()
  const { isLoaded, user } = useUser()
  const { refreshProvider } = useProviderData()

  const handledRef = useRef(false)

  useEffect(() => {
    if (!isLoaded || !user) return

    const run = async () => {
      let savedProviders = clerkVerifiedProvidersState
        ? clerkVerifiedProvidersState.split(',')
        : []

      if (!savedProviders.length) return

      const verifiedProviders =
        user.externalAccounts
          ?.filter(a => a.verification?.status === 'verified')
          .map(a => ({ id: a.id, provider: a.provider })) ?? []

      for (const account of verifiedProviders) {
        const key = `${account.provider}:${account.id}`

        if (!savedProviders.includes(key)) {
          await refreshProvider(
            user.id,
            account.provider as ProviderDataPlatform
          )
          savedProviders = [...savedProviders, key]
        }
      }

      if (savedProviders.length > verifiedProviders.length) {
        savedProviders = verifiedProviders.map(
          a => `${a.provider}:${a.id}`
        )
      }

      setClerkVerifiedProvidersState(savedProviders.join(','))
    }

    run()
  }, [isLoaded, user, clerkVerifiedProvidersState])

  if (!isLoaded) (<LoadingSpinner />)

  return (
    <div className='box-border w-full h-full p-6'>
      <div className="text-zinc-800 text-xl font-semibold leading-9">
        Hey {user?.firstName ?? ''},
      </div>
      <div className="text-zinc-800 text-4xl font-semibold leading-10">
        Let's verify your account to get more insight!
      </div>
      <div className="flex flex-col w-full justify-center items-center gap-4 bg-white mt-24">
        <UserProfile
          additionalOAuthScopes={{
            facebook: META_ADDITIONAL_SCOPES,
            google: GOOGLE_ADDITIONAL_SCOPES,
          }}
          appearance={{
            elements: {
              navbar: 'hidden',
              navbarMobileMenuRow: 'hidden',
              header: 'hidden',
              rootBox: 'w-full',
              cardBox: 'shadow-none w-full',
              scrollBox: 'w-full',
              pageScrollBox: 'p-0',
              profileSection__profile: 'hidden',
              profileSection__connectedAccounts: 'border-none self-center',
              profileSectionHeader: 'hidden',
              profileSectionContent__connectedAccounts: 'w-[24rem]',
              profileSectionItem: 'flex w-full max-w-sm items-center justify-between bg-white rounded-lg px-4 h-11 border transition-all mt-4 [&_p]:font-semibold [&_p]:text-[15px] [&_img]:w-[24px] [&>div>div]:m-auto',
              menuButton__connectedAccounts: 'flex w-full max-w-sm justify-between bg-white rounded-lg px-4 mt-6 h-11 border transition-all [&_span]:text-[15px]',
            },
          }}
        />
      </div>
    </div>
  )
}
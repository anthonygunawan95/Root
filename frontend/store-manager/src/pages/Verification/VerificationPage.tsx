import { LoadingSpinner } from '@/components/LoadingSpinner'
import { BASE_REDIRECT_URL } from '@/constants'
import { reauthorizeGoogleAccount } from '@/integrations/google/auth/oauth'
import { GOOGLE_ADDITIONAL_SCOPES } from '@/integrations/google/constants'
import { reauthorizeMetaAccount } from '@/integrations/meta/auth'
import { META_ADDITIONAL_SCOPES } from '@/integrations/meta/constants'
import { toSentenceCase } from '@/utils/function'
import { useUser } from '@clerk/clerk-react'
import { UserProfile } from '@clerk/clerk-react'

export const VerificationPage = () => {
  const { isLoaded, user } = useUser()

  type AccountResource = NonNullable<typeof user>['externalAccounts'][number]

  /** For demo purpose reauthorize using each service login dialog */
  const reauthorizeAccount = async (account: AccountResource) => {
    try {
      if (account.provider === 'facebook') {
        reauthorizeMetaAccount()
      }

      if (account.provider === 'google') {
        reauthorizeGoogleAccount()
      }
    } catch (err) {
      console.error("Reauthorization failed", err);
    }
  }

  if (!isLoaded) (<LoadingSpinner />)

  const renderVerificationButton = () => {
    if (!user) return null
  
    return user.externalAccounts.map(account => {
      let buttonIcon = ''
      switch (account.provider) {
        case 'facebook':
          buttonIcon = '/facebook.svg'
          break
        case 'google':
          buttonIcon = '/google.svg'
          break
        case 'tiktok':
          buttonIcon = '/tiktok.svg'
          break
      }

      return (
        <button key={account.id} className='flex w-full max-w-sm items-center justify-start bg-white rounded-lg px-4 h-11 border transition-all' onClick={() => reauthorizeAccount(account)}>
          <img src={buttonIcon} className="w-6 h-6" />
          <div className='flex w-full items-center justify-center'>
            <span className="self-center font-semibold text-[15px] tracking-wide">{`Connect ${toSentenceCase(account.provider)} to see more insight`}</span>
          </div>
        </button>
      )
    })
  }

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
              profileSectionItem: 'flex w-full max-w-sm items-center justify-between bg-white rounded-lg px-4 h-11 border transition-all mb-4 [&_p]:font-semibold [&_p]:text-[15px] [&_img]:w-[24px] [&>div>div]:m-auto',
              menuButton__connectedAccounts: 'flex w-full max-w-sm justify-between bg-white rounded-lg px-4 h-11 border transition-all [&_span]:text-[15px]',
            },
          }}
        />
      </div>
    </div>
  )
}
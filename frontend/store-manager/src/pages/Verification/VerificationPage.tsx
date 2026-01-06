import { LoadingSpinner } from '@/components/LoadingSpinner'
import { BASE_REDIRECT_URL } from '@/constants'
import { reauthorizeGoogleAccount } from '@/integrations/google/auth/oauth'
import { GOOGLE_ADDITIONAL_SCOPES } from '@/integrations/google/constants'
import { reauthorizeMetaAccount } from '@/integrations/meta/auth'
import { META_ADDITIONAL_SCOPES } from '@/integrations/meta/constants'
import { toSentenceCase } from '@/utils/function'
import { useUser } from '@clerk/clerk-react'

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
        {renderVerificationButton()}
      </div>
    </div>
  )
}
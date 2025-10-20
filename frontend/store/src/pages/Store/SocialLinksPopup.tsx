import { useStore, useStoreState } from '@/state'
import { Button, classNames } from '@setia/ui'
import { XIcon } from 'lucide-react'

export const SocialLinksPopup = () => {
  const { socialLinksPopupOpen, setSocialLinksPopupOpen } = useStoreState()
  const { store } = useStore()
  const whatsapp = store?.user.whatsapps[0] || null
  const email = store?.user.emails[0] || null
  const discord = store?.user.discords[0] || null

  const getPlatformName = (platform: string) => {
    switch (platform) {
      case 'twitter':
        return 'X'
      case 'instagram':
        return 'Instagram'
      case 'facebook':
        return 'Facebook'
      case 'tiktok':
        return 'TikTok'
      case 'youtube':
        return 'YouTube'
      case 'linkedin':
        return 'LinkedIn'
      case 'personal_website':
        return 'Other Links'
      case 'whatsapp':
        return 'WhatsApp'
      case 'email':
        return 'Email'
      case 'discord':
        return 'Discord'
      default:
        return 'Other Links'
    }
  }

  if (!socialLinksPopupOpen) return null

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="relative h-full w-full">
        {/** overlay */}
        <div
          className="fixed inset-0 bg-black/50 h-screen w-screen"
          onClick={() => setSocialLinksPopupOpen(false)}
        ></div>
        <div className="bg-white rounded-t-3xl z-10 absolute py-6 w-screen bottom-0">
          {/** close button */}
          <Button
            className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
            onClick={() => setSocialLinksPopupOpen(false)}
          >
            <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
          </Button>
          <div className="self-stretch px-4 inline-flex justify-start items-center gap-2.5 w-full">
            <img
              className="w-11 h-11 relative rounded-lg"
              src={store?.user.user_profile?.avatarURL || '/placeholder.svg'}
            />
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
              <div className="self-stretch justify-center text-zinc-800 text-base font-bold font-['Inter'] leading-normal">
                {store?.name}
              </div>
              <div className="self-stretch justify-center text-zinc-800 text-xs font-normal font-['Inter'] leading-none">
                {store?.tagline}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-full mt-4">
            <div className="w-full flex flex-col justify-start items-start gap-2 overflow-hidden px-2">
              <div className="grid grid-cols-4 w-full gap-x-0">
                {store?.user.social_links
                  .filter((link) => link.isActive)
                  .map((link) => (
                    <div
                      key={link.platform}
                      className="flex-1 self-stretch pt-3.5 pb-5 inline-flex flex-col justify-start items-center gap-3.5 overflow-hidden"
                      onClick={() => {
                        window.open(link.url, '_blank')
                      }}
                    >
                      <img
                        className="w-10 h-10 rounded-lg"
                        src={`/icons/${link.platform}.svg`}
                      />
                      <div className="self-stretch text-center justify-center text-zinc-800 text-xs font-normal font-['Inter'] leading-none">
                        {getPlatformName(link.platform)}
                      </div>
                    </div>
                  ))}
                {whatsapp && whatsapp.isActive && (
                  <div
                    key={'whatsapp'}
                    className="flex-1 self-stretch pt-3.5 pb-5 inline-flex flex-col justify-start items-center gap-3.5 overflow-hidden"
                    onClick={() => {
                      window.open(
                        `https://wa.me/+${whatsapp.countryCode}${whatsapp.number}`,
                        '_blank'
                      )
                    }}
                  >
                    <img
                      className="w-10 h-10 rounded-lg"
                      src={`/icons/whatsapp.svg`}
                    />
                    <div className="self-stretch text-center justify-center text-zinc-800 text-xs font-normal font-['Inter'] leading-none">
                      {getPlatformName('whatsapp')}
                    </div>
                  </div>
                )}
                {email && email.isActive && (
                  <div
                    key={'email'}
                    className="flex-1 self-stretch pt-3.5 pb-5 inline-flex flex-col justify-start items-center gap-3.5 overflow-hidden"
                    onClick={() => {
                      window.open(`mailto:${email.email}`, '_blank')
                    }}
                  >
                    <img
                      className="w-10 h-10 rounded-lg"
                      src={`/icons/email.svg`}
                    />
                    <div className="self-stretch text-center justify-center text-zinc-800 text-xs font-normal font-['Inter'] leading-none">
                      {getPlatformName('email')}
                    </div>
                  </div>
                )}
                {discord && discord.isActive && (
                  <div
                    key={'discord'}
                    className="flex-1 self-stretch pt-3.5 pb-5 inline-flex flex-col justify-start items-center gap-3.5 overflow-hidden"
                    onClick={() => {
                      window.open(`${discord.url}`, '_blank')
                    }}
                  >
                    <img
                      className="w-10 h-10 rounded-lg"
                      src={`/icons/discord.svg`}
                    />
                    <div className="self-stretch text-center justify-center text-zinc-800 text-xs font-normal font-['Inter'] leading-none">
                      {getPlatformName('discord')}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

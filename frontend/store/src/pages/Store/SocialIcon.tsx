import { Linkedin, MoreHorizontalIcon } from 'lucide-react'

import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from '@/components'
import { useStoreState } from '@/state'
import { WhatsappLogo } from '@/components/Logo/WhatsappLogo'
import { DiscordLogo } from '@/components/Logo/DiscordLogo'

const SocialIcon = ({ platform, url }: { platform: string; url?: string }) => {
  const { setSocialLinksPopupOpen } = useStoreState()

  return (
    <div
      className="w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 bg-white/90 rounded-full flex items-center justify-center p-1.5 md:p-2 text-[#282828] hover:bg-white hover:text-[#a27035] transition-colors cursor-pointer"
      onClick={() => {
        if (platform === 'more') {
          setSocialLinksPopupOpen(true)
        } else {
          window.open(url, '_blank')
        }
      }}
    >
      {platform === 'twitter' && <TwitterLogo />}
      {platform === 'instagram' && <InstagramLogo />}
      {platform === 'tiktok' && <TiktokLogo />}
      {platform === 'youtube' && <YoutubeLogo />}
      {platform === 'email' && <EmailLogo />}
      {platform.includes('website') && <WebsiteLogo />}
      {platform === 'linkedin' && <Linkedin />}
      {platform === 'more' && <MoreHorizontalIcon />}
      {platform === 'whatsapp' && <WhatsappLogo />}
      {platform === 'discord' && <DiscordLogo />}
    </div>
  )
}

export default SocialIcon

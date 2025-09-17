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
import { DiscordLogo } from '@/components/Logo/DiscordLogo'

const SocialIcon = ({ platform, url }: { platform: string; url?: string }) => {
  const { setSocialLinksPopupOpen } = useStoreState()

  return (
    <div
      onClick={() => {
        if (platform === 'more') {
          setSocialLinksPopupOpen(true)
        } else {
          window.open(url, '_blank')
        }
      }}
      className="bg-white rounded-full p-3"
    >
      {platform === 'twitter' && <TwitterLogo className="text-black h-4 w-4" />}
      {platform === 'instagram' && (
        <InstagramLogo className="text-black h-4 w-4" />
      )}
      {platform === 'tiktok' && <TiktokLogo className="text-black h-4 w-4" />}
      {platform === 'youtube' && <YoutubeLogo className="text-black h-4 w-4" />}
      {platform === 'email' && <EmailLogo className="text-black h-4 w-4" />}
      {platform.includes('website') && (
        <WebsiteLogo className="text-black h-4 w-4" />
      )}
      {platform === 'linkedin' && <Linkedin className="text-black h-4 w-4" />}
      {platform === 'discord' && <DiscordLogo className="text-black h-4 w-4" />}
      {platform === 'more' && (
        <MoreHorizontalIcon className="text-black h-4 w-4" />
      )}
    </div>
  )
}

export default SocialIcon

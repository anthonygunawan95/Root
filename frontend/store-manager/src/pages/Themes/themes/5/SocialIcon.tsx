import { Linkedin, MoreHorizontalIcon } from 'lucide-react'

import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from '@setia/ui'

const SocialIcon = ({ platform, url }: { platform: string; url?: string }) => {
  return (
    <div>
      {platform === 'twitter' && <TwitterLogo className="text-white" />}
      {platform === 'instagram' && <InstagramLogo className="text-white" />}
      {platform === 'tiktok' && <TiktokLogo className="text-white" />}
      {platform === 'youtube' && <YoutubeLogo className="text-white" />}
      {platform === 'email' && <EmailLogo className="text-white" />}
      {platform.includes('website') && <WebsiteLogo className="text-white" />}
      {platform === 'linkedin' && <Linkedin className="text-white" />}
      {platform === 'more' && <MoreHorizontalIcon className="text-white" />}
    </div>
  )
}

export default SocialIcon

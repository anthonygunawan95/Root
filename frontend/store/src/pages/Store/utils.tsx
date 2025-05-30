import { Profile_Social_Links } from '@/queries/generated/graphql'
import SocialIcon from './SocialIcon'

export const renderSocialIcons = (social_links: Profile_Social_Links[]) => {
  if (social_links.length > 2) {
    const activeSocialLinks = social_links.filter((link) => link.isActive)
    const socialIcons: React.ReactNode[] = []

    // check if instagram or tiktok exists, if either exist then instagram always show first, then tiktok 2nd, otherwise show in any order
    const instagram = activeSocialLinks.find(
      (link) => link.platform === 'instagram'
    )
    const tiktok = activeSocialLinks.find((link) => link.platform === 'tiktok')

    if (instagram) {
      socialIcons.push(
        <SocialIcon platform={instagram.platform} url={instagram.url} />
      )
    }

    if (tiktok) {
      socialIcons.push(
        <SocialIcon platform={tiktok.platform} url={tiktok.url} />
      )
    }

    for (var i = socialIcons.length; i < 2; i++) {
      socialIcons.push(
        <SocialIcon
          platform={social_links[i].platform}
          url={social_links[i].url}
        />
      )
    }

    if (activeSocialLinks.length > 2) {
      socialIcons.push(<SocialIcon platform={'more'} />)
    }

    return socialIcons
  }
}

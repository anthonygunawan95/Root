import {
  Profile_Social_Links,
  Store_Products,
} from '@/queries/generated/graphql'
import SocialIcon from './SocialIcon'
import { RichTextRenderer } from '@setia/ui'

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

    // if there are less than 2 active social links, return the social icons
    if (activeSocialLinks.length < 2) {
      return socialIcons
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

export const renderDescription = (product: Store_Products) => {
  if (product.description) {
    return <RichTextRenderer content={product.description} />
  }

  if (product.shortDescription) {
    return product.shortDescription
  }

  return ''
}

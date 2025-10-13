import {
  Profile_Discord,
  Profile_Email,
  Profile_Social_Links,
  Profile_Whatsapp,
  Store_Products,
} from '@/queries/generated/graphql'
import SocialIcon from './SocialIcon'
import { RichTextRenderer } from '@setia/ui'

export const renderSocialIcons = (
  social_links: Profile_Social_Links[],
  whatsapp: Profile_Whatsapp | null,
  email: Profile_Email | null,
  discord: Profile_Discord | null
) => {
  if (social_links.length > 2) {
    var activeWhatsapp
    var activeEmail
    var activeDiscord
    if (whatsapp) {
      activeWhatsapp = whatsapp.isActive ? whatsapp : null
    }
    if (email) {
      activeEmail = email.isActive ? email : null
    }
    if (discord) {
      activeDiscord = discord.isActive ? discord : null
    }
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
    const all = [
      activeWhatsapp,
      activeEmail,
      activeDiscord,
      ...activeSocialLinks,
    ].filter((x) => x?.isActive)
    if (all.length < 2) {
      return socialIcons
    }

    let i = 0
    let whatsappIncluded = false
    let emailIncluded = false
    let discordIncluded = false
    while (socialIcons.length < 2) {
      if (activeWhatsapp && !whatsappIncluded) {
        socialIcons.push(convertWhatsappToSocialIcon(activeWhatsapp))
        whatsappIncluded = true
      } else if (activeEmail && !emailIncluded) {
        socialIcons.push(convertEmailToSocialIcon(activeEmail))
        emailIncluded = true
      } else if (activeDiscord && !discordIncluded) {
        socialIcons.push(convertDiscordToSocialIcon(activeDiscord))
        discordIncluded = true
      } else {
        socialIcons.push(
          <SocialIcon
            platform={activeSocialLinks[i].platform}
            url={activeSocialLinks[i].url}
          />
        )
        i++
      }
    }

    console.log('socialIcons', socialIcons)

    const totalSocials: any[] = [...activeSocialLinks]
    if (activeWhatsapp?.isActive) {
      totalSocials.push(activeWhatsapp)
    }
    if (activeEmail?.isActive) {
      totalSocials.push(activeEmail)
    }
    if (activeDiscord?.isActive) {
      totalSocials.push(activeDiscord)
    }
    if (totalSocials.length > 2) {
      socialIcons.push(<SocialIcon platform={'more'} />)
    }

    return socialIcons
  }
}

const convertWhatsappToSocialIcon = (whatsapp: Profile_Whatsapp) => {
  console.log(`https://wa.me/+${whatsapp.countryCode}${whatsapp.number}`)
  return (
    <SocialIcon
      platform={'whatsapp'}
      url={`https://wa.me/+${whatsapp.countryCode}${whatsapp.number}`}
    />
  )
}

const convertEmailToSocialIcon = (email: Profile_Email) => {
  return <SocialIcon platform={'email'} url={`mailto:${email.email}`} />
}

const convertDiscordToSocialIcon = (discord: Profile_Discord) => {
  return <SocialIcon platform={'discord'} url={discord.url} />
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

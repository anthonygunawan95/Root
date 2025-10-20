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
  // Guard: no links at all
  const activeSocialLinks = (social_links || []).filter((l) => l?.isActive)

  const activeWhatsapp = whatsapp && whatsapp.isActive ? whatsapp : null
  const activeEmail = email && email.isActive ? email : null
  const activeDiscord = discord && discord.isActive ? discord : null

  const totalActiveCount =
    activeSocialLinks.length +
    (activeWhatsapp ? 1 : 0) +
    (activeEmail ? 1 : 0) +
    (activeDiscord ? 1 : 0)

  // If nothing active, return nothing
  if (totalActiveCount === 0) return []

  const socialIcons: React.ReactNode[] = []

  // 1) Prioritize instagram, then tiktok
  const instagram = activeSocialLinks.find((l) => l.platform === 'instagram')
  const tiktok = activeSocialLinks.find((l) => l.platform === 'tiktok')

  if (instagram) {
    socialIcons.push(
      <SocialIcon
        key={`instagram|${instagram.url}`}
        platform={instagram.platform}
        url={instagram.url}
      />
    )
  }

  if (tiktok && socialIcons.length < 2) {
    socialIcons.push(
      <SocialIcon
        key={`tiktok|${tiktok.url}`}
        platform={tiktok.platform}
        url={tiktok.url}
      />
    )
  }

  // Build a remaining list that excludes the ones already added (prevents duplication)
  const remainingLinks = activeSocialLinks.filter(
    (l) => l !== instagram && l !== tiktok
  )

  // Helper to add one icon if we still need slots
  const addIfNeeded = (node: React.ReactNode) => {
    if (socialIcons.length < 2 && node) {
      socialIcons.push(node)
    }
  }

  // 2) Prefer WhatsApp -> Email -> Discord (only if we still need to fill)
  if (socialIcons.length < 2 && activeWhatsapp) {
    addIfNeeded(convertWhatsappToSocialIcon(activeWhatsapp))
  }
  if (socialIcons.length < 2 && activeEmail) {
    addIfNeeded(convertEmailToSocialIcon(activeEmail))
  }
  if (socialIcons.length < 2 && activeDiscord) {
    addIfNeeded(convertDiscordToSocialIcon(activeDiscord))
  }

  // 3) Fill any remaining slots from other active socials (non-IG/TikTok)
  let i = 0
  while (socialIcons.length < 2 && i < remainingLinks.length) {
    const link = remainingLinks[i++]
    addIfNeeded(
      <SocialIcon
        key={`${link.platform}|${link.url}`}
        platform={link.platform}
        url={link.url}
      />
    )
  }

  // If we only have 1 total active, return just that 1 (no duplication)
  // At this point socialIcons.length is 1 when totalActiveCount === 1.
  // Nothing more to do in that case.

  // 4) Add "more" if there are more than 2 active entries overall
  if (totalActiveCount > 2) {
    socialIcons.push(<SocialIcon key="more" platform={'more'} />)
  }

  return socialIcons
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

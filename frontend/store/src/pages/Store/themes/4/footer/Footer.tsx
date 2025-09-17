import { useStoreState } from '@/state'
import { BetaProgramBanner } from './BetaProgramBanner'
import * as motion from 'motion/react-client'
import { useMemo } from 'react'
import { Button } from '@setia/ui'
import { ArrowRightIcon } from 'lucide-react'

export const Footer = () => {
  const { store } = useStoreState()
  const user = store?.user || null
  const whatsapp = user?.whatsapps[0] || null
  const email = user?.emails[0] || null
  const discord = user?.discords[0] || null

  const firstName = useMemo(() => {
    return store?.user.fullName?.split(' ')[0] || ''
  }, [store?.user.fullName])
  const lastName = useMemo(() => {
    return store?.user.fullName?.split(' ')[1] || ''
  }, [store?.user.fullName])

  const socials = useMemo(() => {
    return store?.user.social_links.filter((social) => social.isActive) || []
  }, [store])

  const renderSocialName = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return 'Instagram'
      case 'facebook':
        return 'Facebook'
      case 'twitter':
        return 'Twitter'
      case 'linkedin':
        return 'LinkedIn'
      case 'youtube':
        return 'YouTube'
      case 'tiktok':
        return 'TikTok'
      case 'personal_website':
        return 'Personal Website'
      case 'personal_website_2':
        return 'Other Website'
      case 'personal_website_3':
        return 'Other Website'
      case 'whatsapp':
        return 'WhatsApp'
      case 'discord':
        return 'Discord'
      case 'email':
        return 'Email'
      default:
        return platform
    }
  }

  return (
    <motion.footer
      className="w-full"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <h2 className="text-5xl font-bold mb-6 text-white px-6">Social</h2>
      <div className="grid grid-cols-2 px-6 gap-3">
        {socials.map((social) => (
          <div key={social.platform}>
            <a href={social.url!} target="_blank" rel="noreferrer">
              <Button
                className="bg-[#333] rounded-lg flex items-center justify-between w-full !px-3"
                size="xl"
              >
                <p className="text-base text-white font-semibold">
                  {renderSocialName(social.platform)}
                </p>
                <ArrowRightIcon className="w-4 h-4 text-white/70" />
              </Button>
            </a>
          </div>
        ))}
        {whatsapp && (
          <div key={'whatsapp'} className={whatsapp ? '' : 'hidden'}>
            <a
              href={`https://wa.me/+${whatsapp.countryCode}${whatsapp.number}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                className="bg-[#333] rounded-lg flex items-center justify-between w-full !px-3"
                size="xl"
              >
                <p className="text-base text-white font-semibold">
                  {renderSocialName('whatsapp')}
                </p>
                <ArrowRightIcon className="w-4 h-4 text-white/70" />
              </Button>
            </a>
          </div>
        )}
        {email && (
          <div key={'email'} className={email ? '' : 'hidden'}>
            <a href={`mailto:${email.email}`} target="_blank" rel="noreferrer">
              <Button
                className="bg-[#333] rounded-lg flex items-center justify-between w-full !px-3"
                size="xl"
              >
                <p className="text-base text-white font-semibold">
                  {renderSocialName('email')}
                </p>
                <ArrowRightIcon className="w-4 h-4 text-white/70" />
              </Button>
            </a>
          </div>
        )}
        {discord && (
          <div key={'discord'} className={discord ? '' : 'hidden'}>
            <a href={`${discord.url}`} target="_blank" rel="noreferrer">
              <Button
                className="bg-[#333] rounded-lg flex items-center justify-between w-full !px-3"
                size="xl"
              >
                <p className="text-base text-white font-semibold">
                  {renderSocialName('discord')}
                </p>
                <ArrowRightIcon className="w-4 h-4 text-white/70" />
              </Button>
            </a>
          </div>
        )}
      </div>
      <div className="flex px-6 w-full mt-16">
        <img src="/root-white.svg" alt="root" className="w-20 mb-1" />
        <div className="flex flex-col text-white text-xl ml-3">
          for {firstName[0]}
          {lastName[0]}.
        </div>
      </div>
      <BetaProgramBanner />
    </motion.footer>
  )
}

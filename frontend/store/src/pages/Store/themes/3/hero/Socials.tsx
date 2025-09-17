import { useAtomValue } from 'jotai'
import SocialIcon from './SocialIcon'
import { storeAtom } from '@/state'
import { renderSocialIcons } from '@/pages/Store/utils'

export const Socials = () => {
  const store = useAtomValue(storeAtom)
  const user = store?.user || null
  const whatsapp = user?.whatsapps[0] || null
  const email = user?.emails[0] || null
  const discord = user?.discords[0] || null

  if (!store) return null

  return (
    <div className="flex space-x-2 justify-center">
      {store.user?.social_links.length > 2
        ? renderSocialIcons(store.user?.social_links, whatsapp, email, discord)
        : store.user?.social_links.map((link) => (
            <div
              key={`${link.username}-${link.platform}`}
              className={link.isActive ? '' : 'hidden'}
            >
              <a
                href={link.url!}
                target="_blank"
                rel="noreferrer"
                className="text-black hover:opacity-60 transition-all"
              >
                <SocialIcon platform={link.platform} url={link.url} />
              </a>
            </div>
          ))}
    </div>
  )
}

import { useAtomValue } from 'jotai'
import SocialIcon from './SocialIcon'
import { renderSocialIcons } from '../utils'
import { useStore } from '@/features/store/hooks'
import { Profile_Social_Links } from '@/queries/generated/graphql'

export const Socials = () => {
  const { store } = useStore()

  if (!store) return null

  return (
    <div className="flex space-x-2 justify-center">
      {store.user?.social_links.length > 2
        ? renderSocialIcons(store.user?.social_links as Profile_Social_Links[])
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
                <SocialIcon platform={link.platform} />
              </a>
            </div>
          ))}
    </div>
  )
}

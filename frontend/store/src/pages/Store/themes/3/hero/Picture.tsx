import { useAtomValue } from 'jotai'
import { storeAtom } from '@/state'

export const Picture = () => {
  const store = useAtomValue(storeAtom)

  if (!store || !store.user?.user_profile?.avatarURL) return null

  return (
    <div className="w-full flex items-center justify-center px-6">
      <img
        src={store?.user?.user_profile?.avatarURL}
        alt="store"
        className="rounded-3xl w-full h-full object-cover aspect-[1.333]"
      />
    </div>
  )
}

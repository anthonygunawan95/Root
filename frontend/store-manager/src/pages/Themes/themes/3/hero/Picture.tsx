import { useStore } from '@/features/store/hooks'

export const Picture = () => {
  const { store } = useStore()

  if (!store || !store.user?.user_profiles[0]?.avatarURL) return null

  return (
    <div className="w-full flex items-center justify-center px-6">
      <img
        src={store?.user?.user_profiles[0]?.avatarURL}
        alt="store"
        className="rounded-3xl w-full h-full object-cover aspect-[1.333]"
      />
    </div>
  )
}

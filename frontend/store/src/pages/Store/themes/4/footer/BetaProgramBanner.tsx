import { useStoreState } from '@/state'

export const BetaProgramBanner = () => {
  const { store, referralCode } = useStoreState()

  if (!store) return null

  return (
    <div
      className="w-full px-6 py-2 flex flex-row mb-2"
      onClick={() => {
        // window.open(
        //   `https://dashboard.rootnow.online?code=${encodeURIComponent(
        //     referralCode || ''
        //   )}`,
        //   '_blank'
        // )
        window.open(`https://www.rootnow.online`, '_blank')
      }}
    >
      <p className="text-sm text-white">Click to join our beta program now!</p>
    </div>
  )
}

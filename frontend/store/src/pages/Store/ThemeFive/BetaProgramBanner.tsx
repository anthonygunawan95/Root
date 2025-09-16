import { useStoreState } from '@/state'

export const BetaProgramBanner = () => {
  const { referralCode } = useStoreState()

  return (
    <div
      className="w-full px-4 py-2 flex flex-row items-center justify-center mb-4"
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

import { useStoreState } from '@/state'

export const BetaProgramBanner = () => {
  const { referralCode } = useStoreState()

  return (
    <div
      className="w-full px-4 py-2 bg-black flex flex-row items-center justify-between"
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
      <div>
        <img src="/root-white.svg" alt="root" className="w-12" />
      </div>
      <p className="text-sm text-white">Click to join our beta program now!</p>
    </div>
  )
}

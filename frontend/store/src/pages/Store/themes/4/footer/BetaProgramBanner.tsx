import { useStoreState } from '@/state'
import { useLocation } from 'react-router-dom'

export const BetaProgramBanner = () => {
  const { store } = useStoreState()
  const location = useLocation()

  if (!store) return null

  return (
    <div
      className="w-full px-6 py-2 flex flex-row mb-2"
      onClick={() => {
        window.open(
          `https://dashboard.rootnow.online?ref=${encodeURIComponent(
            location.pathname.split('/')[1]
          )}`,
          '_blank'
        )
      }}
    >
      <p className="text-sm text-white">Click to join our beta program now!</p>
    </div>
  )
}

import { BetaProgramBanner } from './BetaProgramBanner'
import * as motion from 'motion/react-client'
import { useStore } from '@/features/store/hooks'

export const Footer = () => {
  const { store } = useStore()
  return (
    <motion.footer
      className="flex flex-col items-center justify-center mt-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <img src="/root-green.svg" alt="root" className="w-20 mb-1" />
      <div className="flex flex-col items-center justify-center text-neutral-500">
        for @{store?.user?.user_profiles[0]?.username}
      </div>
      <BetaProgramBanner />
    </motion.footer>
  )
}

import { Header } from './Header'
import { Picture } from './Picture'
import { Socials } from '../footer/Socials'
import { Greetings } from './Greetings'
import * as motion from 'motion/react-client'

export const Hero = () => {
  return (
    <motion.section
      className="w-full flex flex-col gap-4 relative text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col justify-between gap-6 w-full z-10">
        <div className="flex flex-col gap-6">
          <Header />
          <Greetings />
        </div>
      </div>
    </motion.section>
  )
}

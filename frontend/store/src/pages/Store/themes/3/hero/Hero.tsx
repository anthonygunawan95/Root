import { Header } from './Header'
import { Picture } from './Picture'
import { Socials } from './Socials'
import { Greetings } from './Greetings'
import * as motion from 'motion/react-client'

export const Hero = () => {
  return (
    <motion.section
      className="w-full flex flex-col gap-4 min-h-screen relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="h-full w-full absolute top-0 left-0 right-0 bottom-0 z-0 flex flex-col items-center justify-center">
        <div className="rounded-full w-96 aspect-square bg-[#D6F9D7] blur-[100px]" />
      </div>
      <div className="flex flex-col justify-between gap-6 h-full w-full z-10">
        <div className="flex flex-col gap-6 h-full">
          <Header />
          <Picture />
          <Socials />
        </div>
        <div className="h-full flex">
          <Greetings />
        </div>
      </div>
    </motion.section>
  )
}

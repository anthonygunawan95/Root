import { useStoreState } from '@/state'
import Forms from '../../Forms'
import { Hero } from './hero/Hero'
import { ProductSection } from './products/ProductSection'
import { FundraisingSection } from './fundraising/FundraisingSection'
import { TipsSection } from './tips/TipsSection'
import { CalendarSection } from './calendar/CalendarSection'
import { QnaSection } from './qna/QnaSection'
import { Footer } from './footer/Footer'
import { MeetingSectionWrapper } from '../../MeetingSectionWrapper'

export const ThemeFour = () => {
  const { selectedProduct } = useStoreState()
  return (
    <main className="h-screen overflow-y-auto w-full flex flex-col gap-8 bg-[#000]">
      <Hero />
      <ProductSection />
      <FundraisingSection />
      <TipsSection />
      <MeetingSectionWrapper MeetingSectionComponent={CalendarSection} />
      <QnaSection />
      <Footer />
      {selectedProduct && <Forms />}
    </main>
  )
}

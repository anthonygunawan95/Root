import { Hero } from './hero/Hero'
import { ProductSection } from './products/ProductSection'
import { FundraisingSection } from './fundraising/FundraisingSection'
import { TipsSection } from './tips/TipsSection'
import { CalendarSection } from './calendar/CalendarSection'
import { QnaSection } from './qna/QnaSection'
import { Footer } from './footer/Footer'
import { useStore } from '@/features/store/hooks'

export const ThemeThree = () => {
  return (
    <main className="h-screen overflow-y-auto w-full flex flex-col gap-8">
      <Hero />
      <ProductSection />
      <FundraisingSection />
      <TipsSection />
      {/* <CalendarSection /> */}
      <QnaSection />
      <Footer />
    </main>
  )
}

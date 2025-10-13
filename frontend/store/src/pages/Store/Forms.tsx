import { ProductType } from '@/queries/generated/graphql'
import { MeetingForm } from './ThemeOne/MeetingForm'
import { ContentForm } from './ContentForm'
import { QnAForm } from './QnAForm'
import { useStore, useStoreState } from '@/state'
import { FundraisingForm } from './FundraisingForm'
import { TipsForm } from './TipsForm'
import { LinkForm } from './LinkForm'
import MeetingForm2 from './ThemeTwo/MeetingForm'
import * as motion from 'motion/react-client'
import { useEffect, useRef, useState } from 'react'
import { MeetingForm3 } from './themes/3/calendar/MeetingForm'
import { MeetingForm4 } from './themes/4/calendar/MeetingForm'
import { MeetingForm5 } from './ThemeFive/MeetingForm'

const Forms = () => {
  const { selectedProduct, setSelectedProduct } = useStoreState()
  const { store } = useStore()
  const themeId = store?.themeID

  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (selectedProduct) {
      setIsVisible(true)
      document.body.style.overflow = 'hidden'
      window.history.pushState({ modal: true }, '')

      const handlePopState = () => {
        setIsVisible(false)
        setTimeout(() => setSelectedProduct(null), 300)
      }

      window.addEventListener('popstate', handlePopState)

      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('popstate', handlePopState)
      }
    }
  }, [selectedProduct, setSelectedProduct])

  // handle close with animation
  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => setSelectedProduct(null), 300) // match animation duration
  }

  const renderMeetingForm = () => {
    if (themeId === 1) return <MeetingForm />
    if (themeId === 2) return <MeetingForm2 />
    if (themeId === 3) return <MeetingForm3 />
    if (themeId === 4) return <MeetingForm4 />
    if (themeId === 5) return <MeetingForm5 />
  }

  if (!selectedProduct) return null

  return (
    <div className="fixed inset-0 z-[100]" ref={containerRef}>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={handleClose}
      />

      {/* Slide-up panel */}
      <motion.div
        className={`flex flex-col gap-2 max-h-[calc(90dvh)] fixed bottom-0 w-full z-10`}
        initial={{ y: '100%' }}
        animate={{ y: isVisible ? 0 : '100%' }}
        transition={{ duration: 0.3 }}
      >
        {selectedProduct?.type === ProductType.Calendar && renderMeetingForm()}
        {selectedProduct?.type === ProductType.Content && <ContentForm />}
        {selectedProduct?.type === ProductType.Qa && <QnAForm />}
        {selectedProduct?.type === ProductType.Fundraising && (
          <FundraisingForm />
        )}
        {selectedProduct?.type === ProductType.Tips && <TipsForm />}
        {selectedProduct?.type === ProductType.Link && <LinkForm />}
      </motion.div>
    </div>
  )
}

export default Forms

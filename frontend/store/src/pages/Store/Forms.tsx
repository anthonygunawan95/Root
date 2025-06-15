import { ProductType } from '@/queries/generated/graphql'

import { MeetingForm } from './MeetingForm'
import { ContentForm } from './ContentForm'
import { QnAForm } from './QnAForm'
import { useStoreState } from '@/state'
import { Button, formatCurrency, formatIDR, Input } from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useEffect } from 'react'
import { FundraisingForm } from './FundraisingForm'
import { TipsForm } from './TipsForm'
import { LinkForm } from './LinkForm'

const Forms = () => {
  const { selectedProduct, setSelectedProduct } = useStoreState()

  // Add this effect to handle body scroll
  useEffect(() => {
    if (selectedProduct) {
      // Push new state into browser history
      window.history.pushState({ modal: true }, '')

      // Lock scroll
      document.body.style.overflow = 'hidden'

      const handlePopState = () => {
        // Close modal when back is pressed
        setSelectedProduct(null)
      }

      // Listen for back button
      window.addEventListener('popstate', handlePopState)

      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('popstate', handlePopState)
      }
    }
  }, [selectedProduct])
  if (!selectedProduct) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="relative h-full w-full">
        {/** overlay */}
        <div className="fixed inset-0 bg-black/50 h-screen w-screen"></div>

        {/** form */}
        {selectedProduct?.type === ProductType.Calendar && <MeetingForm />}
        {selectedProduct?.type === ProductType.Content && <ContentForm />}
        {selectedProduct?.type === ProductType.Qa && <QnAForm />}
        {selectedProduct?.type === ProductType.Fundraising && (
          <FundraisingForm />
        )}
        {selectedProduct?.type === ProductType.Tips && <TipsForm />}
        {selectedProduct?.type === ProductType.Link && <LinkForm />}
      </div>
    </div>
  )
}

export default Forms

import { DatePicker } from '@/components'
import { useStoreState } from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { useBuyContent } from '@/state/store/useBuyContent'
import { XMarkIcon } from '@heroicons/react/24/outline'
import {
  Button,
  formatCurrency,
  formatIDR,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@setia/ui'
import { addHours, format, parseISO } from 'date-fns'
import { XIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'

interface ContentForm {
  email: string
}
export const LinkForm = () => {
  const { slug } = useParams()
  const { selectedProduct, setSelectedProduct } = useStoreState()

  // description
  const description =
    selectedProduct?.description || selectedProduct?.shortDescription || ''

  if (!selectedProduct) return null

  return (
    <>
      <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
        {/** close button */}
        <Button
          className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
          onClick={() => setSelectedProduct(null)}
        >
          <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
        </Button>
        <div className="relative rounded-t-3xl overflow-y-auto max-h-[calc(90dvh)] pb-[84px] w-full">
          {/** image  */}
          <img
            src={selectedProduct.imageURL || '/placeholder.svg'}
            alt={selectedProduct.name}
            className="w-full aspect-[1] object-cover rounded-t-3xl"
          />

          {/** header */}
          <div className="p-4 pb-0 flex flex-col gap-1">
            <p className="text-base text-black-700 font-bold">
              {selectedProduct.name}
            </p>
          </div>

          {/** description */}
          <div className="h-full p-4 overflow-auto">
            <p className="text-sm text-black-700">{description}</p>
          </div>
          <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
            <Button
              variant="primary"
              width="full"
              size="xl"
              className="!rounded-xl !bg-[#A27035]"
              onClick={() => {
                // Track button click
                tracker.track('Product Purchase', {
                  product_id: selectedProduct.ID,
                  product_name: selectedProduct.name,
                  product_type: selectedProduct.type,
                  creator_slug: slug || '',
                  is_free: true // Links are typically free
                })
                window.open(selectedProduct.detail?.url, '_blank')
              }}
            >
              <p className="text-base">{selectedProduct?.ctaText}</p>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

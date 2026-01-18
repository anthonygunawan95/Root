import { DatePicker } from '@/components'
import { useStoreState } from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { useBuyContent } from '@/state/store/useBuyContent'
import { getUserEmail, getUserName, isValidEmail } from '@/utils/userEmail'
import { usePaymentAPI } from '@/state/store/usePaymentAPI'
import { XMarkIcon } from '@heroicons/react/24/outline'
import {
  Button,
  classNames,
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
import { useEffect, useRef, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import { renderDescription } from './utils'
import ImageCarousel from './ImageCarousel'

interface ContentForm {
  email: string
  name: string
}

interface FormErrors {
  email: string | null
}

export const ContentForm = () => {
  const { slug } = useParams()
  const { selectedProduct, setSelectedProduct } = useStoreState()
  const { buyContent, buyContentLoading } = useBuyContent()
  const { createPayment, loading: paymentLoading } = usePaymentAPI()
  const [formProduct, setFormProduct] = useState<ContentForm>({
    email: getUserEmail(), // prefill user email
    name: getUserName(), // prefill user name from localStorage
  })
  const [errors, setErrors] = useState<FormErrors>({
    email: null,
  })

  // form ref
  const formRef = useRef<HTMLDivElement>(null)

  const onSubmit = async () => {
    const paymentWindow = window.open('', '_blank')

    try {
      if (selectedProduct) {
        // Track button click
        tracker.track('Product Purchase', {
          product_id: selectedProduct.ID,
          product_name: selectedProduct.name,
          product_type: selectedProduct.type,
          creator_slug: slug || '',
          is_free: selectedProduct.price === 0,
        })

        // Validate fields
        const newErrors: FormErrors = {
          email: formProduct.email === '' ? 'Email is required' : null,
        }

        // check email format if email is not empty
        if (formProduct.email && !isValidEmail(formProduct.email)) {
          newErrors.email = 'Please enter a valid email address'
        }

        setErrors(newErrors)

        if (newErrors.email) {
          // Add a small delay to ensure the error message is rendered
          setTimeout(() => {
            formRef.current?.scrollTo({
              top: formRef.current.scrollHeight,
              behavior: 'smooth',
            })
          }, 100)
          return
        }

        console.log('on submit', selectedProduct, formProduct)

        // if free, just buy it no payment needed
        if (selectedProduct.price === 0) {
          const success = await buyContent({
            productID: selectedProduct.ID,
            email: formProduct.email,
          })

          if (success) {
            setSelectedProduct(null)
          }
          return
        }

        // Create payment directly
        const result = await createPayment({
          productID: selectedProduct.ID,
          email: formProduct.email,
          name: formProduct.name,
        })

        if (result.success && result.paymentUrl) {
          // Redirect to payment gateway
          if (paymentWindow) {
            paymentWindow.location.replace(result.paymentUrl)
          } else {
            window.location.replace(result.paymentUrl)
          }

          // Close form after successful payment creation
          setSelectedProduct(null)
        }

        if (!result.success && paymentWindow) {
          paymentWindow.close()
        }
      }
    } catch (e) {
      console.log(e)

      if (paymentWindow) {
        paymentWindow.close()
      }
    }
  }

  const showDiscounted =
    selectedProduct &&
    selectedProduct.discount !== 0 &&
    selectedProduct.discount

  const showFree = selectedProduct && selectedProduct.price === 0

  if (!selectedProduct) return null

  console.log('selectedProduct: ', selectedProduct)

  const isAvailable =
    selectedProduct.pay_per_view_contents[0].stock === null ||
    (selectedProduct.pay_per_view_contents[0].stock &&
      selectedProduct.pay_per_view_contents[0].stock > 0)

  return (
    <div className="bg-white rounded-t-3xl p-4 overflow-y-auto">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>
      <div ref={formRef} className="relative w-full">
        {/** image  */}
        <ImageCarousel
          images={selectedProduct.imageURLs}
          name={selectedProduct.name}
        />
        {/** header */}
        <div className="p-4 pb-0 flex flex-col gap-1">
          <p className="text-base text-black-700 font-bold">
            {selectedProduct.name}
          </p>
          <div className="flex flex-col items-start">
            <p
              className={classNames(
                'text-6xl text-[#A27035] font-bold hidden',
                showDiscounted && 'line-through text-black/40 text-base block'
              )}
            >
              {formatIDR(selectedProduct.price)}
            </p>
            <p
              className={classNames(
                ' text-[#A27035] font-bold text-2xl flex flex-row items-center gap-2',
                showDiscounted && ' text-[#A27035] text-2xl'
              )}
            >
              {showFree
                ? 'Free'
                : formatIDR(
                    ((100 - selectedProduct.discount) / 100) *
                      selectedProduct.price
                  )}
              <span
                className={classNames(
                  'text-sm bg-red-100 p-1 rounded-lg text-red-500 hidden',
                  showDiscounted && 'block'
                )}
              >
                -{selectedProduct.discount}%
              </span>
            </p>

            {/* stock */}
            {
              <p className="text-sm text-black">
                {selectedProduct.pay_per_view_contents[0].stock === null
                  ? 'Unlimited'
                  : `Available: ${selectedProduct.pay_per_view_contents[0].stock}`}
              </p>
            }
          </div>
        </div>
        {/** description */}
        <div className="h-full p-4 overflow-auto text-sm text-black-700">
          {renderDescription(selectedProduct)}
        </div>
        <div className="flex flex-col gap-2 px-4 bg-white w-full">
          <div className="flex flex-col gap-1">
            <Input
              type="text"
              value={formProduct.name}
              onChange={(e) => {
                setFormProduct({ ...formProduct, name: e.target.value })
              }}
              disabled={buyContentLoading}
              placeholder="Enter your name"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={formProduct.email}
              onChange={(e) => {
                setFormProduct({ ...formProduct, email: e.target.value })
                setErrors((prev) => ({ ...prev, email: null }))
              }}
              disabled={buyContentLoading}
              placeholder="Enter your email"
              width="full"
              inputSize="xl"
              className={classNames(
                'rounded-xl !text-base',
                errors.email && '!border-red-500'
              )}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-4 bg-white py-4 w-full">
        <Button
          variant="primary"
          width="full"
          size="xl"
          disabled={buyContentLoading || paymentLoading || !isAvailable}
          loading={buyContentLoading || paymentLoading}
          onClick={() => onSubmit()}
          className="!rounded-xl !bg-[#A27035]"
        >
          <p className="text-base">{selectedProduct?.ctaText}</p>
        </Button>
      </div>
    </div>
  )
}

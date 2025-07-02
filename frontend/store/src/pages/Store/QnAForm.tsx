import { useStoreState } from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { useBuyQnA } from '@/state/store/useBuyQnA'
import { getUserEmail, isValidEmail } from '@/utils/userEmail'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button, classNames, formatCurrency, formatIDR, Input } from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'

interface QnAForm {
  email: string
  question: string
}

interface FormErrors {
  email: string | null
  question: string | null
}

export const QnAForm = () => {
  const { slug } = useParams()
  const {
    selectedProduct,
    setSelectedProduct,
    setPaymentPopupOpen,
    setBuyQnAParams,
    setProductType,
  } = useStoreState()
  const { buyQnA, loading } = useBuyQnA()
  const [formProduct, setFormProduct] = useState<QnAForm>({
    email: getUserEmail(), // prefill user email
    question: '',
  })
  const [errors, setErrors] = useState<FormErrors>({
    email: null,
    question: null,
  })

  // form ref
  const formRef = useRef<HTMLDivElement>(null)



  const onSubmit = async () => {
    try {
      if (selectedProduct) {
        // Validate fields
        const newErrors: FormErrors = {
          email: formProduct.email === '' ? 'Email is required' : null,
          question: formProduct.question === '' ? 'Question is required' : null,
        }

        // check email format if email is not empty
        if (formProduct.email && !isValidEmail(formProduct.email)) {
          newErrors.email = 'Please enter a valid email address'
        }

        setErrors(newErrors)

        if (newErrors.email || newErrors.question) {
          // Add a small delay to ensure the error message is rendered
          setTimeout(() => {
            formRef.current?.scrollTo({
              top: formRef.current.scrollHeight,
              behavior: 'smooth',
            })
          }, 100)
          return
        }

        // Track button click only after validation passes
        tracker.track('Product Purchase', {
          product_id: selectedProduct.ID,
          product_name: selectedProduct.name,
          product_type: selectedProduct.type,
          creator_slug: slug || '',
          is_free: selectedProduct.price === 0
        })

        // if free, just buy it no payment needed
        if (showFree) {
          const success = await buyQnA({
            productID: selectedProduct.ID,
            email: formProduct.email,
            question: formProduct.question,
          })

          if (success) {
            setSelectedProduct(null)
          }
          return
        }

        setPaymentPopupOpen(true)
        setProductType('qa')
        setBuyQnAParams({
          productID: selectedProduct.ID,
          email: formProduct.email,
          question: formProduct.question,
        })
      }
    } catch (e) {
      console.log(e)
    }
  }

  const showDiscounted =
    selectedProduct &&
    selectedProduct.discount !== 0 &&
    selectedProduct.discount

  const showFree = selectedProduct && selectedProduct.price === 0

  // description
  const description =
    selectedProduct?.description || selectedProduct?.shortDescription || ''

  if (!selectedProduct) return null

  return (
    <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>{' '}
      <div
        ref={formRef}
        className="relative rounded-t-3xl overflow-y-auto max-h-[calc(90dvh)] pb-[84px] w-full"
      >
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
          <div className="flex flex-col items-start">
            <p
              className={classNames(
                'text-xl text-[#A27035] font-bold hidden',
                showDiscounted && 'line-through text-black/40 text-base block'
              )}
            >
              {formatIDR(selectedProduct.price)}
            </p>
            <p
              className={classNames(
                'text-[#A27035] font-bold text-xl flex flex-row items-center gap-2',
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
          </div>
        </div>
        {/** description */}
        <div className="h-full p-4 overflow-auto">
          <p className="text-sm text-black-700">{description}</p>
        </div>
        {/** form */}
        <div className="flex flex-col gap-2 px-4 bg-white w-full">
          <div className="flex flex-col gap-1">
            <textarea
              value={formProduct.question}
              onChange={(e) => {
                setFormProduct({ ...formProduct, question: e.target.value })
                setErrors((prev) => ({ ...prev, question: null }))
              }}
              disabled={loading}
              placeholder="Type your question here..."
              rows={3}
              className={classNames(
                'w-full border-neutral-300 rounded-xl border p-4',
                errors.question && '!border-red-500'
              )}
            />
            {errors.question && (
              <p className="text-sm text-red-500">{errors.question}</p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={formProduct.email}
              onChange={(e) => {
                setFormProduct({ ...formProduct, email: e.target.value })
                setErrors((prev) => ({ ...prev, email: null }))
              }}
              disabled={loading}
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
        <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
          <Button
            variant="primary"
            width="full"
            size="xl"
            disabled={loading}
            loading={loading}
            onClick={() => onSubmit()}
            className="!rounded-xl !bg-[#A27035]"
          >
            <p className="text-base">{selectedProduct?.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}

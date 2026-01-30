import { useStoreState } from '@/state'
import { getUserEmail, getUserName, isValidEmail } from '@/utils/userEmail'
import { usePaymentAPI } from '@/state/store/usePaymentAPI'
import {
  Button,
  Checkbox,
  formatDateDDMMYYYY,
  formatIDR,
  Input,
  Progress,
} from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import CurrencyField from '@/components/CurrencyField'
import { renderDescription } from './utils'
import ImageCarousel from './ImageCarousel'

type FormErrors = {
  email: string | null
  amount: string | null
}

export const FundraisingForm = () => {
  const { slug } = useParams()
  const {
    selectedProduct,
    setProductType,
    setPaymentPopupOpen,
    fundraisingContribution,
    setFundraisingContribution,
    setSelectedProduct,
  } = useStoreState()

  const { createPayment, loading: paymentLoading } = usePaymentAPI()

  const [amount, setAmount] = useState(fundraisingContribution.amount)
  const [errors, setErrors] = useState<FormErrors>({
    email: null,
    amount: null,
  })

  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setFundraisingContribution((prev) => ({
      ...prev,
      userEmail: getUserEmail(),
    }))
  }, [setFundraisingContribution])

  useEffect(() => {
    if (!selectedProduct) return
    setFundraisingContribution((prev) => ({
      ...prev,
      campaignID: selectedProduct.campaign?.ID,
    }))
  }, [selectedProduct, setFundraisingContribution])

  if (!selectedProduct) return null

  const validate = () => {
    const next: FormErrors = { email: null, amount: null }

    const email = fundraisingContribution.userEmail?.trim()
    if (!email) next.email = 'Email is required'
    else if (!isValidEmail(email))
      next.email = 'Please enter a valid email address'

    if (
      !fundraisingContribution.amount ||
      fundraisingContribution.amount < 1000
    ) {
      next.amount = 'Amount must be greater than 1,000'
    }

    setErrors(next)
    return !next.email && !next.amount
  }

  const onSubmit = async () => {
    if (!selectedProduct) return

    if (!validate()) {
      setTimeout(() => {
        formRef.current?.scrollTo({
          top: formRef.current.scrollHeight,
          behavior: 'smooth',
        })
      }, 100)
      return
    }
    
    const paymentWindow = window.open('', '_blank')

    try {
      tracker.track('Product Purchase', {
        product_id: selectedProduct.ID,
        product_name: selectedProduct.name,
        product_type: selectedProduct.type,
        creator_slug: slug || '',
        is_free: false,
      })

      // ✅ Create payment with custom amount
      const result = await createPayment({
        productID: selectedProduct.ID,
        email: fundraisingContribution.userEmail,
        name: getUserName() || fundraisingContribution.userEmail.split('@')[0],
        metadata: {
          campaignID: fundraisingContribution.campaignID,
          isAnonymous: fundraisingContribution.isAnonymous,
          message: fundraisingContribution.message,
          amount: fundraisingContribution.amount,
        },
      })

      if (result.success && result.paymentUrl) {
        // redirect to payment gateway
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
    } catch (e) {
      console.log(e)

      if (paymentWindow) {
        paymentWindow.close()
      }
    }
  }

  const totalFund =
    selectedProduct.campaign?.contributions?.reduce(
      (acc, val) => acc + val.amount,
      0
    ) || 0

  return (
    <div className="bg-white rounded-t-3xl p-4 flex flex-col gap-2">
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>

      <div
        ref={formRef}
        className="relative overflow-y-auto h-[calc(90dvh)] w-full"
      >
        <div className="py-4 pb-0 flex flex-col gap-1 mb-8">
          <ImageCarousel
            images={selectedProduct.imageURLs}
            name={selectedProduct.name}
          />

          <div className="flex justify-between items-center mb-2 md:mb-3 mt-3">
            <h3 className="font-bold overflow-hidden text-ellipsis whitespace-nowrap">
              {selectedProduct.campaign?.title}
            </h3>
            {selectedProduct.campaign?.deadline && (
              <span className="text-xs text-black-700">
                Until{' '}
                {formatDateDDMMYYYY(
                  selectedProduct.campaign?.deadline,
                  'dd MMM yy'
                )}
              </span>
            )}
          </div>

          <div className="h-2 md:h-3 bg-[#eaecf0] rounded-full mb-3">
            <Progress
              value={(totalFund / selectedProduct.campaign?.amount) * 100}
            />

            <div className="flex justify-between text-xs mt-2 mb-4">
              <div>
                <p className="text-black-700">Have Funded</p>
                <p className="font-bold">{formatIDR(totalFund)}</p>
              </div>
              <div className="text-right">
                <p className="text-black-700">Targeted Fund</p>
                <p className="font-bold">
                  {formatIDR(selectedProduct.campaign?.amount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="py-4 text-sm text-black-700">
          {renderDescription(selectedProduct)}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={fundraisingContribution.userEmail}
              onChange={(e) => {
                setFundraisingContribution((prev) => ({
                  ...prev,
                  userEmail: e.target.value,
                }))
                setErrors((prev) => ({ ...prev, email: null }))
              }}
              placeholder="Enter your email"
              width="full"
              inputSize="xl"
              disabled={paymentLoading}
              className={`rounded-xl !text-base !px-3 ${
                errors.email ? '!border-red-500' : ''
              }`}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <CurrencyField
              value={amount}
              onChange={setAmount}
              onChangeFieldValue={(e) => {
                const rawValue = e.target.value.replace(/[^0-9]/g, '')
                const numericValue = rawValue ? parseInt(rawValue) : 0
                setFundraisingContribution((prev) => ({
                  ...prev,
                  amount: numericValue,
                }))
                setErrors((prev) => ({ ...prev, amount: null }))
              }}
              placeholder="Enter your amount"
              className={`w-full rounded-xl !text-base ${
                errors.amount ? '!border-red-500' : ''
              }`}
            />
            {errors.amount && (
              <p className="text-sm text-red-500">{errors.amount}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <textarea
              value={fundraisingContribution.message}
              onChange={(e) =>
                setFundraisingContribution((prev) => ({
                  ...prev,
                  message: e.target.value,
                }))
              }
              placeholder="Enter your message"
              className="rounded-xl p-3 !text-base bg-white focus:border-black border border-neutral-300"
              rows={3}
              disabled={paymentLoading}
            />
          </div>

          <div className="flex flex-row items-center gap-2 my-1">
            <Checkbox
              checked={fundraisingContribution.isAnonymous}
              onCheckedChange={(checked) =>
                setFundraisingContribution((prev) => ({
                  ...prev,
                  isAnonymous: checked ? true : false,
                }))
              }
              className="shadow-none"
              id="fundraising-anonymous"
              disabled={paymentLoading}
            />
            <label
              htmlFor="fundraising-anonymous"
              className="text-sm text-black-700"
            >
              I want to remain anonymous
            </label>
          </div>

          <Button
            variant="primary"
            width="full"
            size="xl"
            onClick={onSubmit}
            disabled={paymentLoading || fundraisingContribution.amount <= 0}
            loading={paymentLoading}
            className="!rounded-xl !bg-[#A27035] mb-8"
          >
            <p className="text-base">{selectedProduct.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}

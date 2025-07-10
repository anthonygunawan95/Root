import {
  CreateFundraisingCampaignInput,
  CreateFundraisingContributionInput,
} from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { getUserEmail, isValidEmail } from '@/utils/userEmail'
import {
  Button,
  Checkbox,
  classNames,
  formatDate,
  formatDateDDMMYYYY,
  formatIDR,
  Input,
  Progress,
  useToast,
} from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useRef } from 'react'
import { useEffect, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import CurrencyField from '@/components/CurrencyField'
import { set } from 'date-fns'

interface FormErrors {
  email: string | null
  amount: string | null
}

export const TipsForm = () => {
  const { slug } = useParams()
  const {
    selectedProduct,
    setProductType,
    setPaymentPopupOpen,
    tipsParams,
    setTipsParams,
    setSelectedProduct,
  } = useStoreState()

  // prefill user email
  useEffect(() => {
    setTipsParams({
      ...tipsParams,
      userEmail: getUserEmail(),
    })
  }, [])

  const [amount, setAmount] = useState(tipsParams.amount)

  const [errors, setErrors] = useState<FormErrors>({
    email: null,
    amount: null,
  })

  const formRef = useRef<HTMLDivElement>(null)

  const onSubmit = async () => {
    const newErrors: FormErrors = {
      email: tipsParams.userEmail === '' ? 'Email is required' : null,
      amount:
        tipsParams.amount === 0 || isNaN(Number(tipsParams.amount))
          ? 'Amount is required'
          : null,
    }

    // check email format if email is not empty
    if (tipsParams.userEmail && !isValidEmail(tipsParams.userEmail)) {
      newErrors.email = 'Please enter a valid email address'
    }

    setErrors(newErrors)

    if (newErrors.email || newErrors.amount) {
      // Smooth scroll to bottom
      formRef.current?.scrollTo({
        top: formRef.current.scrollHeight,
        behavior: 'smooth',
      })
      return
    }

    try {
      if (selectedProduct && tipsParams.userEmail !== '') {
        // Track button click
        tracker.track('Product Purchase', {
          product_id: selectedProduct.ID,
          product_name: selectedProduct.name,
          product_type: selectedProduct.type,
          creator_slug: slug || '',
          is_free: false,
        })

        console.log('on submit', selectedProduct, tipsParams)
        console.log('tipsParams: ', tipsParams)
        setPaymentPopupOpen(true)
        setProductType('tips')
      }
    } catch (e) {
      console.log(e)
    }
  }

  // description
  const description =
    selectedProduct?.description || selectedProduct?.shortDescription || ''

  if (!selectedProduct) return null

  const totalFund =
    selectedProduct.campaign?.contributions?.reduce(
      (acc, val) => acc + val.amount,
      0
    ) || 0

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

        <div
          ref={formRef}
          className="relative overflow-y-auto max-h-[calc(90dvh)] pb-[84px] w-full"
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
          </div>

          {/** description */}
          <div className="h-full p-4">
            <p className="text-sm text-black-700">{description}</p>
          </div>
          <div className="flex flex-col gap-2 px-4 bg-white bottom-0 py-4 w-full">
            <div className="flex flex-col gap-1">
              <Input
                type="email"
                value={tipsParams.userEmail}
                onChange={(e) => {
                  setTipsParams({
                    ...tipsParams,
                    userEmail: e.target.value,
                  })
                  setErrors((prev) => ({ ...prev, email: null }))
                }}
                placeholder="Enter your email"
                width="full"
                inputSize="xl"
                className={classNames(
                  'rounded-xl !text-base !px-3',
                  errors.email && '!border-red-500'
                )}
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
                  setTipsParams({
                    ...tipsParams,
                    amount: parseInt(e.target.value),
                  })
                  setErrors((prev) => ({ ...prev, amount: null }))
                }}
                placeholder="Enter your amount"
                className={classNames(
                  'w-full rounded-xl !text-base',
                  errors.amount && '!border-red-500'
                )}
              />

              {errors.amount && (
                <p className="text-sm text-red-500">{errors.amount}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <textarea
                value={tipsParams.message}
                onChange={(e) =>
                  setTipsParams({
                    ...tipsParams,
                    message: e.target.value,
                  })
                }
                placeholder="Enter your message"
                className="rounded-xl p-3 !text-base bg-white focus:border-black border border-neutral-300"
                rows={3}
              />
            </div>
            <div className="flex flex-row items-center gap-2 my-1">
              <Checkbox
                checked={tipsParams.isAnonymous}
                onCheckedChange={(checked) =>
                  setTipsParams({
                    ...tipsParams,
                    isAnonymous: checked ? true : false,
                  })
                }
                className="shadow-none"
                id="tips-anonymous"
              />
              <label
                htmlFor="tips-anonymous"
                className="text-sm text-black-700"
              >
                I want to remain anonymous
              </label>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
          <Button
            variant="primary"
            width="full"
            size="xl"
            onClick={() => onSubmit()}
            className="!rounded-xl !bg-[#A27035]"
          >
            <p className="text-base">{selectedProduct.ctaText}</p>
          </Button>
        </div>
      </div>
    </>
  )
}

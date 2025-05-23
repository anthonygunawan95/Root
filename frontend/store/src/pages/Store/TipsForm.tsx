import {
  CreateFundraisingCampaignInput,
  CreateFundraisingContributionInput,
} from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { getUserEmail } from '@/utils/userEmail'
import {
  Button,
  Checkbox,
  formatDate,
  formatDateDDMMYYYY,
  formatIDR,
  Input,
  Progress,
} from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useRef } from 'react'
import { useEffect, useState } from 'react'

export const TipsForm = () => {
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

  // track product view
  const { trackProductView } = useTracking()
  useEffect(() => {
    const track = async () => {
      await trackProductView(selectedProduct?.ID)
    }

    track()
  }, [selectedProduct])

  const onSubmit = async () => {
    try {
      console.log('on submit', selectedProduct, tipsParams)
      if (selectedProduct && tipsParams.userEmail !== '') {
        console.log('tipsParams: ', tipsParams)
        setPaymentPopupOpen(true)
        setProductType('tips')
      }
    } catch (e) {
      console.log(e)
    }
  }

  const formRef = useRef<HTMLDivElement>(null)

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

        <div className="relative overflow-y-auto max-h-[calc(90dvh)] pb-[320px] w-full">
          {/** image  */}
          <img
            src={selectedProduct.imageURL || '/placeholder.svg'}
            alt={selectedProduct.name}
            className="w-full aspect-[1.5] object-cover rounded-t-3xl"
          />

          {/** header */}
          <div className="p-4 pb-0 flex flex-col gap-1">
            <p className="text-base text-black-700 font-bold">
              {selectedProduct.name}
            </p>
          </div>

          {/** description */}
          <div className="h-full p-4">
            <p className="text-sm text-black-700">
              {selectedProduct.description}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={tipsParams.userEmail}
              onChange={(e) =>
                setTipsParams({
                  ...tipsParams,
                  userEmail: e.target.value,
                })
              }
              placeholder="Enter your email"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base !px-3"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="number"
              value={tipsParams.amount}
              onChange={(e) =>
                setTipsParams({
                  ...tipsParams,
                  amount: parseInt(e.target.value),
                })
              }
              placeholder="Enter your amount"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base"
              prefix="IDR"
              prefixClassName="!pr-1 !text-base"
            />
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
            <label htmlFor="tips-anonymous" className="text-sm text-black-700">
              I want to remain anonymous
            </label>
          </div>
          <Button
            variant="primary"
            width="full"
            size="xl"
            disabled={tipsParams.userEmail === '' || tipsParams.amount === 0}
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

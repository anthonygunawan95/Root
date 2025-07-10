import { useStoreState } from '@/state'
import { getUserEmail } from '@/utils/userEmail'
import {
  Button,
  Checkbox,
  formatDateDDMMYYYY,
  formatIDR,
  Input,
  Progress,
} from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import { useEffect } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import CurrencyField from '@/components/CurrencyField'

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

  // prefill user email
  useEffect(() => {
    setFundraisingContribution({
      ...fundraisingContribution,
      userEmail: getUserEmail(),
    })
  }, [])

  const [amount, setAmount] = useState(fundraisingContribution.amount)

  // update fundraising campaign id
  useEffect(() => {
    if (selectedProduct) {
      setFundraisingContribution({
        ...fundraisingContribution,
        campaignID: selectedProduct.campaign?.ID,
      })
    }
  }, [selectedProduct])

  const onSubmit = async () => {
    try {
      if (selectedProduct && fundraisingContribution.userEmail !== '') {
        // Track button click
        tracker.track('Product Purchase', {
          product_id: selectedProduct.ID,
          product_name: selectedProduct.name,
          product_type: selectedProduct.type,
          creator_slug: slug || '',
          is_free: false,
        })

        console.log('on submit', selectedProduct, fundraisingContribution)
        console.log('fundraisingContribution: ', fundraisingContribution)
        setPaymentPopupOpen(true)
        setProductType('fundraising')
      }
    } catch (e) {
      console.log(e)
    }
  }

  const formRef = useRef<HTMLDivElement>(null)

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
      <div className="bg-white absolute max-h-[90dvh] w-screen bottom-0">
        <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full rounded-t-3xl z-10">
          {/** close button */}
          <Button
            className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
            onClick={() => setSelectedProduct(null)}
          >
            <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
          </Button>

          <div className="relative overflow-y-auto max-h-[calc(90dvh)] w-full">
            {/** header */}
            <div className="py-4 pb-0 flex flex-col gap-1 mb-8">
              <div className="flex justify-between items-center mb-2 md:mb-3">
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

            {/** description */}
            <div className="h-full py-4">
              <p className="text-sm text-black-700">{description}</p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={fundraisingContribution.userEmail}
              onChange={(e) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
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
            <CurrencyField
              value={amount}
              onChange={setAmount}
              onChangeFieldValue={(e) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
                  amount: parseInt(e.target.value),
                })
              }
              placeholder="Enter your amount"
              className="w-full rounded-xl !text-base"
            />
          </div>
          <div className="flex flex-col gap-1">
            <textarea
              value={fundraisingContribution.message}
              onChange={(e) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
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
              checked={fundraisingContribution.isAnonymous}
              onCheckedChange={(checked) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
                  isAnonymous: checked ? true : false,
                })
              }
              className="shadow-none"
              id="fundraising-anonymous"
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
            disabled={
              fundraisingContribution.userEmail === '' ||
              fundraisingContribution.amount === 0
            }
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

import { MeetingFormInterface, useBuyMeeting, useStoreState } from '@/state'
import { getUserEmail } from '@/utils/userEmail'
import {
  Button,
  classNames,
  convertMonthToNumber,
  formatIDR,
  Input,
} from '@setia/ui'
import { addMinutes, parse } from 'date-fns'
import { formatInTimeZone } from 'date-fns-tz'
import { XIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'

export default function MeetingForm() {
  const { slug } = useParams()
  const {
    setSelectedProduct,
    selectedProduct,
    selectedTimeSlot,
    selectedDate,
    selectedMonth,
    selectedYear,
    setPaymentPopupOpen,
    setProductType,
    setBuyMeetingParams,
  } = useStoreState()

  if (!selectedProduct) return null

  const showDiscounted =
    selectedProduct &&
    selectedProduct.discount !== 0 &&
    selectedProduct.discount

  const showFree = selectedProduct && selectedProduct.price === 0

  // description
  const description =
    selectedProduct.description || selectedProduct.shortDescription || ''

  const formattedSelectedTimeRange = useMemo(() => {
    if (
      !selectedYear ||
      !selectedMonth ||
      !selectedDate ||
      !selectedTimeSlot ||
      !selectedProduct?.availability?.slotDuration
    ) {
      return ''
    }

    try {
      const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone
      const monthIndex = new Date(`${selectedMonth} 1`).getMonth()

      const startTime = parse(
        `${selectedYear}-${monthIndex + 1}-${selectedDate} ${selectedTimeSlot}`,
        'yyyy-M-d HH:mm',
        new Date()
      )
      const endTime = addMinutes(
        startTime,
        selectedProduct.availability.slotDuration
      )

      return `${formatInTimeZone(
        startTime,
        userTz,
        'd MMMM yyyy, hh.mm a'
      )} - ${formatInTimeZone(endTime, userTz, 'hh.mm a')}`
    } catch {
      return ''
    }
  }, [
    selectedYear,
    selectedMonth,
    selectedDate,
    selectedTimeSlot,
    selectedProduct,
  ])

  const { submitBuyMeeting, buyMeetingLoading } = useBuyMeeting()
  const [formProduct, setFormProduct] = useState<MeetingFormInterface>({
    date: null,
    timeslot: '',
    formattedDate: '',
    email: getUserEmail(), // prefill user email
  })

  return (
    <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>
      <div className="self-stretch w-full py-6 bg-zinc-800 rounded-tl-3xl rounded-tr-3xl inline-flex flex-col justify-end items-center gap-6 overflow-hidden">
        <div className="self-stretch px-6 flex flex-col justify-start items-start gap-1">
          <div className="self-stretch flex flex-col justify-start items-start gap-1">
            <div className="self-stretch flex flex-col justify-start items-start gap-1">
              <div className="self-stretch justify-center text-white text-base font-bold leading-normal">
                {selectedProduct.name}
              </div>
              <div className="flex flex-col items-start">
                <p
                  className={classNames(
                    'text-6xl text-[#A27035] font-bold hidden',
                    showDiscounted &&
                      'line-through text-black/40 text-base block'
                  )}
                >
                  {formatIDR(selectedProduct.price)}
                </p>
                <p
                  className={classNames(
                    ' text-[#A27035] font-bold text-2xl flex flex-row items-center gap-2',
                    showDiscounted && 'text-[#A27035] text-2xl'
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
            <div className="self-stretch justify-center text-stone-50 text-xs font-normal leading-none">
              {description}
            </div>
          </div>
        </div>
        <div className="self-stretch px-6 flex flex-col justify-start items-start gap-1">
          <div className="self-stretch flex flex-col justify-start items-start gap-1">
            <div className="self-stretch justify-center text-stone-50 text-base font-bold leading-normal">
              {formattedSelectedTimeRange}
            </div>
          </div>
        </div>
        <div className="px-6 w-full flex flex-col justify-center items-start gap-6 overflow-hidden">
          <div className="self-stretch flex flex-col justify-start items-start gap-2">
            <div className="self-stretch justify-start text-stone-300 text-sm font-semibold leading-snug">
              Email
            </div>
            <Input
              type="email"
              value={formProduct.email}
              onChange={(e) =>
                setFormProduct({ ...formProduct, email: e.target.value })
              }
              disabled={buyMeetingLoading}
              placeholder="Enter your email"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base"
            />
          </div>
        </div>
        <div className="px-6 w-full pb-5 flex flex-col justify-center items-start gap-6 overflow-hidden">
          <Button
            variant="primary"
            width="full"
            size="xl"
            disabled={
              buyMeetingLoading ||
              formProduct.email === '' ||
              selectedTimeSlot === ''
            }
            loading={buyMeetingLoading}
            onClick={() => {
              // Track button click
              if (selectedProduct) {
                tracker.track('Product Purchase', {
                  product_id: selectedProduct.ID,
                  product_name: selectedProduct.name,
                  product_type: selectedProduct.type,
                  creator_slug: slug || '',
                  is_free: showFree,
                })
              }
              submitBuyMeeting(formProduct, showFree)
            }}
            className="!rounded-xl !bg-[#A27035]"
          >
            <p className="text-base">{selectedProduct?.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}

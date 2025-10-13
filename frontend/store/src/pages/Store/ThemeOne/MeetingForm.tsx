import { DatePicker } from '@/components'
import {
  MeetingFormInterface,
  selectedDateAtom,
  useAvailableTimeSlots,
  useBuyMeeting,
  useStoreState,
} from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { getUserEmail } from '@/utils/userEmail'
import { XMarkIcon } from '@heroicons/react/24/outline'
import {
  Button,
  classNames,
  convertMonthToNumber,
  formatCurrency,
  formatIDR,
  Input,
  parseRRule,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@setia/ui'
import { addHours, addMilliseconds, format, parseISO } from 'date-fns'
import {
  fromZonedTime,
  toZonedTime,
  formatInTimeZone,
  getTimezoneOffset,
} from 'date-fns-tz'
import { XIcon } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import { renderDescription } from '../utils'
import { useAtom } from 'jotai'

export const MeetingForm = ({ color = '#A27035' }: { color?: string }) => {
  const { slug } = useParams()
  const {
    selectedProduct,
    setSelectedProduct,
    setOnSuccessPayment,
    setBuyMeetingParams,
    setPaymentPopupOpen,
    setProductType,
    availableDates,
    timeSlotOptions,
    setTimeSlotOptions,
    selectedTimeSlot,
    setSelectedTimeSlot,
  } = useStoreState()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const hoursScrollContainerRef = useRef<HTMLDivElement>(null)
  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom)

  if (!selectedDate) return null

  const selectedMonthDates = useMemo(
    () =>
      availableDates[selectedProduct?.ID][
        selectedDate[selectedProduct?.ID].month
      ],
    [availableDates, selectedDate, selectedProduct]
  )

  const { submitBuyMeeting, buyMeetingLoading } = useBuyMeeting()
  const [formProduct, setFormProduct] = useState<MeetingFormInterface>({
    date: null,
    timeslot: '',
    formattedDate: '',
    email: getUserEmail(), // prefill user email
  })

  // need to also get creator's booked time slots and disable them
  const { getSelectedDayAvailableTimeSlots, availableTimeSlotsLoading } =
    useAvailableTimeSlots()
  useEffect(() => {
    if (
      selectedProduct &&
      selectedDate &&
      selectedDate[selectedProduct?.ID].month
    ) {
      const filterDate = new Date()
      filterDate.setMonth(
        convertMonthToNumber(selectedDate[selectedProduct?.ID].month)
      )
      filterDate.setDate(selectedDate[selectedProduct?.ID].date)
      getSelectedDayAvailableTimeSlots(
        selectedProduct.ID,
        format(filterDate, 'yyyy-MM-dd') + 'T00:00:00',
        selectedProduct?.availability?.timezone ?? 'UTC'
      )
    }
  }, [selectedProduct, selectedDate, selectedDate[selectedProduct?.ID].month])

  if (!selectedProduct) return null

  const showDiscounted =
    selectedProduct &&
    selectedProduct.discount !== 0 &&
    selectedProduct.discount

  const showFree = selectedProduct.price === 0

  return (
    <div className="bg-white rounded-t-3xl">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>
      <div className="relative rounded-t-3xl overflow-y-auto max-h-[calc(90dvh)] w-full">
        {/** header */}
        <div className="p-4 pb-0 flex flex-col gap-1">
          <p className="text-base text-black-700 font-bold">
            {selectedProduct.name}
          </p>
          <div className="flex flex-col items-start">
            <p
              className={classNames(
                `text-6xl text-[${color}] font-bold hidden`,
                showDiscounted && 'line-through text-black/40 text-base block'
              )}
            >
              {formatIDR(selectedProduct.price)}
            </p>
            <p
              className={classNames(
                `text-[${color}] font-bold text-2xl flex flex-row items-center gap-2`,
                showDiscounted && `text-[${color}] text-2xl`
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
        <div className="h-full p-4 overflow-auto text-sm text-black-700">
          {renderDescription(selectedProduct)}
        </div>

        <div className="px-4">
          <Select
            value={selectedDate[selectedProduct?.ID].month}
            onValueChange={(value: string) => {
              setSelectedDate((prev) => ({
                ...prev,
                [selectedProduct?.ID]: {
                  ...prev[selectedProduct?.ID],
                  month: value,
                },
              }))
            }}
          >
            <SelectTrigger className="w-full rounded-full h-12 px-4">
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {Object.keys(availableDates[selectedProduct?.ID]).map(
                  (month) => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  )
                )}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="relative py-4 pb-0">
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className="px-4 flex overflow-x-auto gap-4 pb-3 scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {selectedMonthDates.dates.map((date: any, index: any) => (
                <div
                  key={index}
                  className={`
                  flex-shrink-0 flex flex-col gap-1 w-[calc(20%-3px)] !min-w-[80px]
                  rounded-lg p-2 text-center cursor-pointer border border-[#eaecf0]
                  ${
                    selectedDate[selectedProduct?.ID].date === date
                      ? `bg-[${color}] text-white`
                      : 'bg-white'
                  }
                  ${date.status === 'Sold' ? 'opacity-70' : ''}
                `}
                  onClick={() => {
                    setSelectedDate((prev) => ({
                      ...prev,
                      [selectedProduct?.ID]: {
                        ...prev[selectedProduct?.ID],
                        date: date,
                      },
                    }))
                    setSelectedTimeSlot('')
                  }}
                >
                  <div className="text-base font-medium">
                    {format(
                      new Date(
                        new Date().getFullYear(),
                        convertMonthToNumber(
                          selectedDate[selectedProduct?.ID].month
                        ),
                        date
                      ),
                      'eee'
                    )}
                  </div>
                  <div className="text-4xl font-bold">{date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="relative">
            <div
              ref={hoursScrollContainerRef}
              className="flex overflow-x-auto gap-2 pb-3 scrollbar-hide scroll-smooth px-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {timeSlotOptions.map((timeSlot: any, index: any) => (
                <Button
                  key={index}
                  className={classNames(
                    'text-base font-medium border rounded-lg py-2 px-4 border-neutral-300',
                    selectedTimeSlot === timeSlot.value
                      ? `bg-[${color}] text-white`
                      : 'bg-white text-black'
                  )}
                  onClick={() => {
                    setSelectedTimeSlot(timeSlot.value)
                  }}
                >
                  {timeSlot.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-4 bg-white w-full">
          <div className="flex flex-col gap-1">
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

        <div className="px-4 mt-4 py-4 w-full">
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
            className={classNames('!rounded-xl', `!bg-[${color}]`)}
          >
            <p className="text-base">{selectedProduct?.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}

import { DatePicker } from '@/components'
import { useAvailableTimeSlots, useBuyMeeting, useStoreState } from '@/state'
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

interface MeetingForm {
  date: Date | null
  formattedDate: string
  timeslot: string
  email: string
}
export const MeetingForm = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setOnSuccessPayment,
    setBuyMeetingParams,
    setPaymentPopupOpen,
    setProductType,
    selectedDate,
    selectedMonth,
    availableDates,
    setSelectedMonth,
    setSelectedDate,
  } = useStoreState()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const hoursScrollContainerRef = useRef<HTMLDivElement>(null)
  const selectedMonthDates = useMemo(
    () => availableDates[selectedMonth],
    [availableDates, selectedMonth]
  )

  // track product view
  const { trackProductView } = useTracking()
  useEffect(() => {
    const track = async () => {
      await trackProductView(selectedProduct?.ID)
    }

    track()
  }, [selectedProduct])

  const { buyMeeting, buyMeetingLoading } = useBuyMeeting()
  const [formProduct, setFormProduct] = useState<MeetingForm>({
    date: null,
    timeslot: '',
    formattedDate: '',
    email: getUserEmail(), // prefill user email
  })
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<{
    label: string
    value: string
  }>({
    label: '',
    value: '',
  })
  const [timeSlotOptions, setTimeSlotOptions] = useState<
    { label: string; value: string }[]
  >([])
  console.log('availableDates: ', availableDates)

  // need to also get creator's booked time slots and disable them
  const { getAvailableTimeSlots, availableTimeSlotsLoading } =
    useAvailableTimeSlots()
  useEffect(() => {
    if (selectedProduct && selectedDate && selectedMonth) {
      const filterDate = new Date()
      filterDate.setMonth(convertMonthToNumber(selectedMonth))
      filterDate.setDate(selectedDate)
      getSelectedDayAvailableTimeSlots(
        selectedProduct.ID,
        format(filterDate, 'yyyy-MM-dd') + 'T00:00:00'
      )
    }
  }, [selectedProduct, selectedDate, selectedMonth])
  const getSelectedDayAvailableTimeSlots = async (
    productID: string,
    date: string
  ) => {
    try {
      const timeSlots = await getAvailableTimeSlots({ productID, date })

      const creatorTz = selectedProduct?.availability?.timezone ?? 'UTC'
      const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone

      const baseDate = new Date(date) // This should be a date in creator's timezone

      const creatorOffset = getTimezoneOffset(creatorTz, baseDate)
      const userOffset = getTimezoneOffset(userTz, baseDate)
      const offsetDiff = userOffset - creatorOffset // in ms

      const options = timeSlots.map((slot) => {
        const [h, m] = slot.split(':').map(Number)

        // Correct Date construction
        const dateInCreatorTz = new Date(
          baseDate.getFullYear(),
          baseDate.getMonth(), // JS months are 0-based
          baseDate.getDate(),
          h,
          m,
          0,
          0
        )

        // Manually shift to user timezone
        const localDate = addMilliseconds(dateInCreatorTz, offsetDiff)

        return {
          label: formatInTimeZone(localDate, userTz, 'HH:mm'),
          value: formatInTimeZone(localDate, userTz, 'HH:mm'),
        }
      })

      if (timeSlots.length === 0) {
        setSelectedTimeSlot({
          label: 'No time slots available',
          value: '',
        })
        setTimeSlotOptions([])
        return
      }

      setTimeSlotOptions(options)
    } catch (e) {
      console.error(e)
    }
  }
  const onSubmit = async () => {
    try {
      if (selectedProduct) {
        formProduct.timeslot = selectedTimeSlot.value
        const filterDate = new Date()
        filterDate.setMonth(convertMonthToNumber(selectedMonth))
        filterDate.setDate(selectedDate)

        // check if am/pm
        if (selectedTimeSlot.label.includes('PM')) {
          var curTimeslot = formProduct.timeslot.split(':')
          curTimeslot[0] = (parseInt(curTimeslot[0]) + 12).toString()
          formProduct.timeslot = curTimeslot.join(':')
        }
        console.log('timeslot: ', formProduct.timeslot, selectedTimeSlot)
        formProduct.formattedDate = formatDateForBackend(
          filterDate,
          formProduct.timeslot
        )
        console.log('formProduct: ', formProduct)

        // if free, just buy it no payment needed
        if (showFree) {
          const success = await buyMeeting({
            productID: selectedProduct.ID,
            date: formProduct.formattedDate,
            email: formProduct.email,
          })

          if (success) {
            setSelectedProduct(null)
          }
          return
        }

        setPaymentPopupOpen(true)
        setProductType('calendar')
        setBuyMeetingParams({
          productID: selectedProduct.ID,
          date: formProduct.formattedDate,
          email: formProduct.email,
        })
      }
    } catch (e) {
      console.log(e)
    }
  }

  const formatDateForBackend = (localDate: Date, timeSlot: string) => {
    const [hour, minute] = timeSlot.split(':').map(Number)
    const baseDate = new Date(localDate)
    baseDate.setHours(hour, minute, 0, 0)

    // Return as UTC string (what backend expects)
    return baseDate.toISOString().split('.')[0]
  }

  const showDiscounted =
    selectedProduct &&
    selectedProduct.discount !== 0 &&
    selectedProduct.discount

  const showFree = selectedProduct && selectedProduct.price === 0

  // description
  const description =
    selectedProduct?.description || selectedProduct?.shortDescription || ''

  console.log('timeslot options: ', timeSlotOptions)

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

          {/** description */}
          <div className="h-full p-4 overflow-auto">
            <p className="text-sm text-black-700">{description}</p>
          </div>

          <div className="px-4">
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full rounded-full h-12 px-4">
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {Object.keys(availableDates).map((month) => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  ))}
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
                    selectedDate === date
                      ? 'bg-[#a27035] text-white'
                      : 'bg-white'
                  }
                  ${date.status === 'Sold' ? 'opacity-70' : ''}
                `}
                    onClick={() => {
                      setSelectedDate(date)
                      setSelectedTimeSlot({
                        label: '',
                        value: '',
                      })
                    }}
                  >
                    <div className="text-base font-medium">
                      {format(
                        new Date(
                          new Date().getFullYear(),
                          convertMonthToNumber(selectedMonth),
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
                      selectedTimeSlot.value === timeSlot.value
                        ? 'bg-[#a27035] text-white'
                        : 'bg-white text-black'
                    )}
                    onClick={() => {
                      setSelectedTimeSlot(timeSlot)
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

          <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
            <Button
              variant="primary"
              width="full"
              size="xl"
              disabled={
                buyMeetingLoading ||
                formProduct.email === '' ||
                selectedTimeSlot.value === ''
              }
              loading={buyMeetingLoading}
              onClick={() => onSubmit()}
              className="!rounded-xl !bg-[#A27035]"
            >
              <p className="text-base">{selectedProduct?.ctaText}</p>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

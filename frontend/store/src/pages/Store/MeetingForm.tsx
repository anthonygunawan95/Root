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
  SelectItem,
  SelectTrigger,
} from '@setia/ui'
import { addHours, format, parseISO } from 'date-fns'
import { XIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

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
  } = useStoreState()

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
    console.log('productID: ', productID, 'date: ', date)
    try {
      const timeSlots = await getAvailableTimeSlots({
        productID: productID,
        date: date,
      })

      if (timeSlots.length === 0) {
        setSelectedTimeSlot({
          label: 'No time slots available',
          value: '',
        })
        setTimeSlotOptions([])
        return
      }

      // generate options
      const timeSlotOptions: { label: string; value: string }[] = []
      for (let i = 0; i < timeSlots.length; i++) {
        const byHour = timeSlots[i].split(':')[0]
        const byMinute = timeSlots[i].split(':')[1]
        const isAm = byHour < 12
        const hour = byHour <= 12 ? byHour : byHour - 12
        const minute = byMinute
        const timeSlot = {
          label: `${hour}:${minute} ${isAm ? 'AM' : 'PM'}`,
          value: `${hour}:${minute}`,
        }
        timeSlotOptions.push(timeSlot)
      }
      setSelectedTimeSlot(timeSlotOptions[0])
      setTimeSlotOptions(timeSlotOptions)
    } catch (e) {
      console.log(e)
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

  const formatDateForBackend = (date: Date, timeSlot: string) => {
    console.log('date: ', date, 'timeslot: ', timeSlot)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}T${timeSlot}:00`
  }

  console.log('selected product: ', selectedProduct)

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
            <div className="flex flex-col items-start">
              <p
                className={classNames(
                  'text-xl text-black font-bold hidden',
                  showDiscounted && 'line-through text-black/40 text-base block'
                )}
              >
                {formatIDR(selectedProduct.price)}
              </p>
              <p
                className={classNames(
                  'text-[#A27035] font-bold text-xl flex flex-row items-center gap-2',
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

          <div className="flex flex-col gap-2 px-4 bg-white w-full">
            <Select
              size="xl"
              width="full"
              value={selectedTimeSlot.value}
              onValueChange={(value) => {
                const timeSlot = timeSlotOptions.find(
                  (time) => time.value === value
                )
                if (!timeSlot) return
                setSelectedTimeSlot(timeSlot)
              }}
              disabled={
                buyMeetingLoading ||
                timeSlotOptions.length === 0 ||
                availableTimeSlotsLoading
              }
            >
              <SelectTrigger className="!rounded-xl">
                {availableTimeSlotsLoading
                  ? 'Loading...'
                  : selectedTimeSlot.label}
              </SelectTrigger>
              <SelectContent>
                {timeSlotOptions.map((time) => (
                  <SelectItem value={time.value}>{time.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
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
              disabled={buyMeetingLoading || formProduct.email === ''}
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

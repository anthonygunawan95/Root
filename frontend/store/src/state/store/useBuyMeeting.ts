import { useBuyMeetingMutation } from '@/queries/generated/graphql'
import { getUserName, storeUserEmail } from '@/utils/userEmail'
import { convertMonthToNumber, useToast } from '@setia/ui'
import { selectedDateAtom, useStoreState } from './useStoreState'
import { parse } from 'date-fns'
import { useAtom } from 'jotai'
import { usePaymentAPI } from './usePaymentAPI'

export interface MeetingFormInterface {
  date: Date | null
  formattedDate: string
  timeslot: string
  email: string
}
export const useBuyMeeting = () => {
  const [_buyMeeting, { data, loading, error }] = useBuyMeetingMutation()

  // toast
  const { toast } = useToast()

  const { createPayment, loading: paymentLoading } = usePaymentAPI()

  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom)
  const {
    selectedProduct,
    selectedTimeSlot,
    timeSlotOptions,
    setSelectedProduct,
    setBuyMeetingParams,
    setPaymentPopupOpen,
    setProductType,
    setTimeSlotOptions,
    setSelectedTimeSlot,
  } = useStoreState()

  const buyMeeting = async ({
    productID,
    date,
    email,
  }: {
    productID: string
    date: string
    email: string
  }) => {
    try {
      const resp = await _buyMeeting({
        variables: {
          productId: productID,
          date: date,
          email: email,
        },
      })
      const success = resp.data?.buyMeeting
      if (success) {
        toast({
          title: 'Success',
          description: 'You will get meeting invite shortly via email.',
        })

        setTimeSlotOptions((prev) =>
          prev.filter((ts) => ts.value !== selectedTimeSlot)
        )
        setSelectedTimeSlot(timeSlotOptions[0].value)

        // if success, store user email for future use
        storeUserEmail(email)

        return true
      }
    } catch (e: any) {
      console.log('error: ', e)
      if (e.message === 'calendar is not available') {
        alert(
          'This time slot is no longer available. Please choose another one.'
        )
      }
    }
    return false
  }

  const formatDateForBackend = (localDate: Date, timeSlot: string) => {
    const [hour, minute] = timeSlot.split(':').map(Number)
    const baseDate = new Date(localDate)
    baseDate.setHours(hour, minute, 0, 0)

    // Return as UTC string (what backend expects)
    return baseDate.toISOString().split('.')[0]
  }

  const submitBuyMeeting = async (
    formProduct: MeetingFormInterface,
    showFree: boolean
  ) => {
    if (!selectedProduct || !selectedTimeSlot) return

    const paymentWindow = window.open('', '_blank')

    console.log('formProduct: ', formProduct, selectedDate, selectedTimeSlot)

    // Create a base date by parsing something like "Apr 10 2025"
    const baseDate = parse(
      `${selectedDate[selectedProduct?.ID].date} ${
        selectedDate[selectedProduct?.ID].month
      } ${selectedDate[selectedProduct?.ID].year}`,
      'd LLLL yyyy',
      new Date()
    )

    console.log('baseDate: ', baseDate)

    formProduct.date = baseDate
    formProduct.timeslot = selectedTimeSlot
    formProduct.formattedDate = formatDateForBackend(baseDate, selectedTimeSlot)

    console.log('formProduct: ', formProduct)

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

    // Create payment directly
    const result = await createPayment({
      productID: selectedProduct.ID,
      email: formProduct.email,
      name: getUserName() || formProduct.email.split('@')[0],
      metadata: {
        date: formProduct.formattedDate,
      },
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

  return {
    formatDateForBackend,
    submitBuyMeeting,
    buyMeeting,
    buyMeetingData: data,
    buyMeetingLoading: loading || paymentLoading,
    buyMeetingError: error,
  }
}

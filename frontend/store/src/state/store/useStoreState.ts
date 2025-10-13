import {
  CreateFundraisingContributionInput,
  CreateTipInput,
  Product,
  Store_Products,
} from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'
import { Store_Stores } from '@/queries/generated/graphql'

export const storeAtom = atom<Store_Stores | null>(null)

// selected product
const _selectedProductAtom = atom<Store_Products | null>(null)

// calendar
const _buyMeetingParamsAtom = atom<{
  productID: string
  date: string
  email: string
}>({
  productID: '',
  date: '',
  email: '',
})

export type SelectedDate = {
  date: number
  month: string
  year: string
}
export const selectedDateAtom = atom<{ [key: string]: SelectedDate }>({})

// export const _selectedDateAtom = atom<{ [key: string]: number }>({})
// export const _selectedMonthAtom = atom<{ [key: string]: string }>()
// export const _selectedYearAtom = atom<{ [key: string]: string }>()
// const _selectedYearAtom = atom<string>(
//   new Date().toLocaleString('default', { year: 'numeric' })
// )
const selectedTimeSlotAtom = atom<string>('')
const timeSlotOptionsAtom = atom<{ label: string; value: string }[]>([])

export interface AvailableDate {
  [key: string]: {
    dates: number[]
    timeSlots: string[]
  }
}
export const _availableDatesAtom = atom<{ [key: string]: AvailableDate }>({})

// content
const _buyContentParamsAtom = atom<{
  productID: string
  email: string
  name: string
}>({
  productID: '',
  email: '',
  name: '',
})

// qna
const _buyQnAParamsAtom = atom<{
  productID: string
  email: string
  question: string
}>({
  productID: '',
  email: '',
  question: '',
})

// fundraising
const _fundraisingContributionAtom = atom<CreateFundraisingContributionInput>({
  amount: 0,
  campaignID: '',
  isAnonymous: false,
  message: '',
  userEmail: '',
})

// tips
const _tipsParamsAtom = atom<CreateTipInput>({
  amount: 0,
  message: '',
  userEmail: '',
  productID: '',
  isAnonymous: false,
})

// payment
const _productTypeAtom = atom<
  'calendar' | 'content' | 'qa' | 'fundraising' | 'tips'
>('calendar')
const _paymentPopupOpenAtom = atom<boolean>(false)
const _onSuccessPaymentAtom = atom<() => Promise<void> | null>()

// social links popup
const _socialLinksPopupOpenAtom = atom<boolean>(false)

// referral code
const _referralCodeAtom = atom<string | null>(null)

export const useStoreState = () => {
  // store
  const [store, setStore] = useAtom(storeAtom)

  // selected product
  const [selectedProduct, setSelectedProduct] = useAtom(_selectedProductAtom)

  // calendar
  const [buyMeetingParams, setBuyMeetingParams] = useAtom(_buyMeetingParamsAtom)
  // const [selectedDate, setSelectedDate] = useAtom(_selectedDateAtom)
  // const [selectedMonth, setSelectedMonth] = useAtom(_selectedMonthAtom)
  // const [selectedYear, setSelectedYear] = useAtom(_selectedYearAtom)
  const [selectedTimeSlot, setSelectedTimeSlot] = useAtom(selectedTimeSlotAtom)
  const [timeSlotOptions, setTimeSlotOptions] = useAtom(timeSlotOptionsAtom)

  const [availableDates, setAvailableDates] = useAtom(_availableDatesAtom)

  // content
  const [buyContentParams, setBuyContentParams] = useAtom(_buyContentParamsAtom)

  // payment
  const [productType, setProductType] = useAtom(_productTypeAtom)
  const [paymentPopupOpen, setPaymentPopupOpen] = useAtom(_paymentPopupOpenAtom)
  const [onSuccessPayment, setOnSuccessPayment] = useAtom(_onSuccessPaymentAtom)

  // qna
  const [buyQnAParams, setBuyQnAParams] = useAtom(_buyQnAParamsAtom)

  // fundraising
  const [fundraisingContribution, setFundraisingContribution] = useAtom(
    _fundraisingContributionAtom
  )

  // tips
  const [tipsParams, setTipsParams] = useAtom(_tipsParamsAtom)

  // social links popup
  const [socialLinksPopupOpen, setSocialLinksPopupOpen] = useAtom(
    _socialLinksPopupOpenAtom
  )

  // referral code
  const [referralCode, setReferralCode] = useAtom(_referralCodeAtom)

  return {
    // store
    store,
    setStore,

    // selected product
    selectedProduct,
    setSelectedProduct,

    // calendar
    buyMeetingParams,
    setBuyMeetingParams,
    // selectedDate,
    // setSelectedDate,
    // selectedMonth,
    // setSelectedMonth,
    availableDates,
    setAvailableDates,
    // selectedYear,
    // setSelectedYear,
    selectedTimeSlot,
    setSelectedTimeSlot,
    timeSlotOptions,
    setTimeSlotOptions,

    // content
    buyContentParams,
    setBuyContentParams,

    // payment
    productType,
    setProductType,
    paymentPopupOpen,
    setPaymentPopupOpen,
    onSuccessPayment,
    setOnSuccessPayment,

    // qna
    buyQnAParams,
    setBuyQnAParams,

    // fundraising
    fundraisingContribution,
    setFundraisingContribution,

    // tips
    tipsParams,
    setTipsParams,

    // social links popup
    socialLinksPopupOpen,
    setSocialLinksPopupOpen,

    // referral code
    referralCode,
    setReferralCode,
  }
}

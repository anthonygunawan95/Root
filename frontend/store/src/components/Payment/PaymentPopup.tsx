import { ProductType } from '@/queries/generated/graphql'
import { useBuyMeeting, useStoreState } from '@/state'
import { useBuyContent } from '@/state/store/useBuyContent'
import { useBuyQnA } from '@/state/store/useBuyQnA'
import { useFundraisingContributions } from '@/state/store/useFundraisingContributions'
import { useTips } from '@/state/store/useTips'
import { Button, Dialog, DialogContent, DialogTitle } from '@setia/ui'
import { QrCode } from 'lucide-react'

export const PaymentPopup = () => {
  const {
    paymentPopupOpen,
    setPaymentPopupOpen,
    onSuccessPayment,
    buyMeetingParams,
    productType,
    selectedProduct,
    setSelectedProduct,
    buyContentParams,
    buyQnAParams,
    fundraisingContribution,
    setFundraisingContribution,
    tipsParams,
  } = useStoreState()
  const { buyMeeting, buyMeetingLoading } = useBuyMeeting()
  const { buyContent, buyContentLoading } = useBuyContent()
  const { buyQnA, loading: buyQnALoading } = useBuyQnA()
  const { createContribution, loading: buyFundraisingLoading } =
    useFundraisingContributions()
  const { createTip, loading: buyTipsLoading } = useTips()
  const handleOnSuccessPayment = async () => {
    var success = false
    if (productType === 'calendar') {
      console.log('PaymentPopup handleOnSuccessPayment calendar')
      success = await buyMeeting(buyMeetingParams)
    } else if (productType === 'content') {
      success = await buyContent(buyContentParams)
    } else if (productType === 'qa') {
      console.log('PaymentPopup handleOnSuccessPayment qa')
      success = await buyQnA(buyQnAParams)
    } else if (productType === 'fundraising') {
      console.log('PaymentPopup handleOnSuccessPayment fundraising')
      success = await createContribution({
        amount: fundraisingContribution.amount,
        campaignID: fundraisingContribution.campaignID,
        isAnonymous: fundraisingContribution.isAnonymous,
        message: fundraisingContribution.message,
        userEmail: fundraisingContribution.userEmail,
      })
    } else if (productType === ProductType.Tips) {
      console.log('PaymentPopup handleOnSuccessPayment tips')
      success = await createTip({
        ...tipsParams,
        productID: selectedProduct?.ID || '',
      })
    }

    // on success
    if (success) {
      setPaymentPopupOpen(false)
      setSelectedProduct(null)
    }
  }
  const buttonLoading =
    buyMeetingLoading ||
    buyContentLoading ||
    buyQnALoading ||
    buyTipsLoading ||
    buyFundraisingLoading
  const buttonDisabled = buttonLoading

  return (
    <Dialog open={paymentPopupOpen} onOpenChange={setPaymentPopupOpen}>
      <DialogContent className="bg-white rounded-3xl max-w-[90%] z-[102]">
        <DialogTitle>Payment</DialogTitle>
        <div className="flex flex-col items-center justify-center pt-2">
          <p>Scan the QR code to complete payment</p>
          <QrCode size={200} />
          <Button
            size="lg"
            variant="primary"
            className="mt-4"
            onClick={() => handleOnSuccessPayment()}
            disabled={buttonDisabled}
            loading={buttonLoading}
          >
            <p className="">Complete Payment</p>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

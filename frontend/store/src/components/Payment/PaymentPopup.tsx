import { useBuyMeeting, useStoreState } from "@/state";
import { useBuyContent } from "@/state/store/useBuyContent";
import { useBuyQnA } from "@/state/store/useBuyQnA";
import { Button, Dialog, DialogContent, DialogTitle } from "@setia/ui";
import { QrCode } from "lucide-react";

export const PaymentPopup = () => {
  const {
    paymentPopupOpen,
    setPaymentPopupOpen,
    onSuccessPayment,
    buyMeetingParams,
    productType,
    setSelectedProduct,
    buyContentParams,
    buyQnAParams,
  } = useStoreState();
  const { buyMeeting, buyMeetingLoading } = useBuyMeeting();
  const { buyContent, buyContentLoading } = useBuyContent();
  const { buyQnA, loading: buyQnALoading } = useBuyQnA();
  const handleOnSuccessPayment = async () => {
    if (productType === "calendar") {
      console.log("PaymentPopup handleOnSuccessPayment calendar");
      const success = await buyMeeting(buyMeetingParams);
      if (success) {
        setPaymentPopupOpen(false);
        setSelectedProduct(null);
      }
    } else if (productType === "content") {
      const success = await buyContent(buyContentParams);
      if (success) {
        setPaymentPopupOpen(false);
        setSelectedProduct(null);
      }
    } else if (productType === "qa") {
      console.log("PaymentPopup handleOnSuccessPayment qa");
      const success = await buyQnA(buyQnAParams);
      if (success) {
        setPaymentPopupOpen(false);
        setSelectedProduct(null);
      }
    }
  };
  const buttonLoading = buyMeetingLoading || buyContentLoading || buyQnALoading;
  const buttonDisabled = buttonLoading;

  return (
    <Dialog open={paymentPopupOpen} onOpenChange={setPaymentPopupOpen}>
      <DialogContent className="bg-white rounded-lg max-w-[90%]">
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
  );
};

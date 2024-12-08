import { useBuyMeeting, useStoreState } from "@/state";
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
  } = useStoreState();
  const { buyMeeting, buyMeetingLoading } = useBuyMeeting();

  const handleOnSuccessPayment = async () => {
    if (productType === "calendar") {
      console.log("PaymentPopup handleOnSuccessPayment calendar");
      const success = await buyMeeting(buyMeetingParams);
      if (success) {
        setPaymentPopupOpen(false);
        setSelectedProduct(null);
      }
    }
  };
  const buttonLoading = buyMeetingLoading;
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

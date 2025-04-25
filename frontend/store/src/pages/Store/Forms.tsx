import { ProductType } from "@/queries/generated/graphql";

import { MeetingForm } from "./MeetingForm";
import { ContentForm } from "./ContentForm";
import { QnAForm } from "./QnAForm";
import { useStoreState } from "@/state";
import { Button, formatCurrency, formatIDR, Input } from "@setia/ui";
import { XIcon } from "lucide-react";
import { useEffect } from "react";
import { FundraisingForm } from "./FundraisingForm";

const Forms = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setOnSuccessPayment,
    setProductType,
    setBuyContentParams,
    setPaymentPopupOpen,
  } = useStoreState();

  // Add this effect to handle body scroll
  useEffect(() => {
    if (selectedProduct) {
      // Prevent scrolling on the body when modal is open
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scrolling when modal is closed
      document.body.style.overflow = "unset";
    }

    // Cleanup function to ensure we re-enable scrolling when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProduct]);

  if (!selectedProduct) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="relative h-full w-full">
        {/** close button */}
        <Button
          className="absolute top-[calc(10dvh-50px)] right-2 bg-white rounded-full p-3 h-9 w-9 z-20"
          onClick={() => setSelectedProduct(null)}
        >
          <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
        </Button>

        {/** overlay */}
        <div className="fixed inset-0 bg-black/50 h-screen w-screen"></div>

        {/** form */}
        {selectedProduct?.type === ProductType.Calendar && <MeetingForm />}
        {selectedProduct?.type === ProductType.Content && <ContentForm />}
        {selectedProduct?.type === ProductType.Qa && <QnAForm />}
        {selectedProduct?.type === ProductType.Fundraising && (
          <FundraisingForm />
        )}
      </div>
    </div>
  );
};

export default Forms;

import { DatePicker } from "@/components";
import { useStoreState } from "@/state";
import { useTracking } from "@/state/analytics/useTracking";
import { useBuyContent } from "@/state/store/useBuyContent";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Button,
  formatCurrency,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@setia/ui";
import { addHours, format, parseISO } from "date-fns";
import { useEffect, useState } from "react";

interface ContentForm {
  email: string;
}
export const ContentForm = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setOnSuccessPayment,
    setProductType,
    setBuyContentParams,
    setPaymentPopupOpen,
  } = useStoreState();
  const { buyContent, buyContentLoading } = useBuyContent();
  const [formProduct, setFormProduct] = useState<ContentForm>({
    email: "",
  });

  // track product view
  const { trackProductView } = useTracking();
  useEffect(() => {
    const track = async () => {
      await trackProductView(selectedProduct?.ID);
    };

    track();
  }, [selectedProduct]);

  const onSubmit = async () => {
    try {
      console.log("on submit", selectedProduct, formProduct);
      if (selectedProduct && formProduct.email !== "") {
        console.log("formProduct: ", formProduct);
        setPaymentPopupOpen(true);
        setProductType("content");
        setBuyContentParams({
          productID: selectedProduct.ID,
          email: formProduct.email,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row items-center justify-between">
        <h2 className="text-lg font-bold">{selectedProduct?.name}</h2>
        <Button
          className="!p-0"
          onClick={() => setSelectedProduct(null)}
          disabled={buyContentLoading}
        >
          <XMarkIcon className="text-black h-6 w-6" strokeWidth={2} />
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-base">{selectedProduct?.description}</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-base">Email</p>
          <Input
            type="email"
            value={formProduct.email}
            onChange={(e) =>
              setFormProduct({ ...formProduct, email: e.target.value })
            }
            disabled={buyContentLoading}
            placeholder="Enter your email"
            width="full"
            inputSize="lg"
          />
        </div>
        <div className="flex flex-row items-center justify-between font-bold">
          <p>Price</p>
          <p>{formatCurrency(selectedProduct?.price || 0, "IDR")}</p>
        </div>
        <Button
          variant="primary"
          width="full"
          size="lg"
          disabled={buyContentLoading || formProduct.email === ""}
          loading={buyContentLoading}
          onClick={() => onSubmit()}
        >
          <p className="text-base">Buy Content</p>
        </Button>
      </div>
    </div>
  );
};

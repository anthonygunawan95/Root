import { DatePicker } from "@/components";
import { useStoreState } from "@/state";
import { useTracking } from "@/state/analytics/useTracking";
import { useBuyContent } from "@/state/store/useBuyContent";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Button,
  formatCurrency,
  formatIDR,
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

  if (!selectedProduct) return null;

  return (
    <>
      <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] overflow-y-auto w-screen bottom-0">
        <div className="relative h-full pb-[132px] w-full">
          {/** image  */}
          <img
            src={selectedProduct.imageURL || "/placeholder.svg"}
            alt={selectedProduct.name}
            className="w-full aspect-[1.5] object-cover rounded-t-3xl"
          />

          {/** header */}
          <div className="p-4 pb-0 flex flex-col gap-1">
            <p className="text-base text-black-700 font-bold">
              {selectedProduct.name}
            </p>
            <p className="text-xl text-black-700 font-bold">
              {formatIDR(selectedProduct.price)}
            </p>
          </div>

          {/** description */}
          <div className="h-full p-4 overflow-auto">
            <p className="text-sm text-black-700">
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
            </p>
          </div>
          <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
            <div className="flex flex-col gap-1">
              <Input
                type="email"
                value={formProduct.email}
                onChange={(e) =>
                  setFormProduct({ ...formProduct, email: e.target.value })
                }
                disabled={buyContentLoading}
                placeholder="Enter your email"
                width="full"
                inputSize="xl"
                className="rounded-xl !text-base"
              />
            </div>
            <Button
              variant="primary"
              width="full"
              size="xl"
              disabled={buyContentLoading || formProduct.email === ""}
              loading={buyContentLoading}
              onClick={() => onSubmit()}
              className="!rounded-xl !bg-[#A27035]"
            >
              <p className="text-base">Buy Content</p>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

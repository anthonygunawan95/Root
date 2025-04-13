import { useStoreState } from "@/state";
import { useTracking } from "@/state/analytics/useTracking";
import { useBuyQnA } from "@/state/store/useBuyQnA";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Button, formatCurrency, Input } from "@setia/ui";
import { useEffect, useState } from "react";

interface QnAForm {
  email: string;
  question: string;
}

export const QnAForm = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setPaymentPopupOpen,
    setBuyQnAParams,
    setProductType,
  } = useStoreState();
  const { buyQnA, loading } = useBuyQnA();
  const [formProduct, setFormProduct] = useState<QnAForm>({
    email: "",
    question: "",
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
      if (selectedProduct) {
        console.log("formProduct: ", formProduct);
        setPaymentPopupOpen(true);
        setProductType("qa");
        setBuyQnAParams({
          productID: selectedProduct.ID,
          email: formProduct.email,
          question: formProduct.question,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };
  console.log("selectedProduct", selectedProduct);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row items-center justify-between">
        <h2 className="text-lg font-bold">{selectedProduct?.name}</h2>
        <Button
          className="!p-0"
          onClick={() => setSelectedProduct(null)}
          disabled={loading}
        >
          <XMarkIcon className="text-black h-6 w-6" strokeWidth={2} />
        </Button>
      </div>
      <p>{selectedProduct?.description}</p>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-base">Email</p>
          <Input
            type="email"
            value={formProduct.email}
            onChange={(e) =>
              setFormProduct({ ...formProduct, email: e.target.value })
            }
            disabled={loading}
            placeholder="Enter your email"
            width="full"
            inputSize="lg"
          />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-base">Question</p>
          {/** TODO: Make textarea component in UI folder */}
          <textarea
            value={formProduct.question}
            onChange={(e) =>
              setFormProduct({ ...formProduct, question: e.target.value })
            }
            disabled={loading}
            placeholder="Type your question here..."
            rows={5}
            className="w-full border-neutral-300 rounded-md border p-4"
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
          disabled={
            loading || formProduct.email === "" || formProduct.question === ""
          }
          loading={loading}
          onClick={() => onSubmit()}
        >
          <p className="text-base">Submit Question</p>
        </Button>
      </div>
    </div>
  );
};

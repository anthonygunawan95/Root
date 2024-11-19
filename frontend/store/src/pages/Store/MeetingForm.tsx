import { useBuyMeeting, useStoreState } from "@/state";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Button,
  formatCurrency,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@setia/ui";
import { useState } from "react";

export const MeetingForm = () => {
  const { selectedProduct, setSelectedProduct } = useStoreState();
  const { buyMeeting, buyMeetingLoading } = useBuyMeeting();
  const [formProduct, setFormProduct] = useState({
    date: "2024-12-01T09:00:00",
  });
  console.log("selected product", selectedProduct);

  const onSubmit = async () => {
    try {
      if (selectedProduct) {
        const success = await buyMeeting({
          // @ts-ignore
          productID: selectedProduct.ID,
          date: formProduct.date,
        });
        if (success) {
          setSelectedProduct(null);
        }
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
          disabled={buyMeetingLoading}
        >
          <XMarkIcon className="text-black h-6 w-6" strokeWidth={2} />
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-base">Date</p>
          <Select
            size="lg"
            width="full"
            value={formProduct.date}
            onValueChange={(value) => {
              console.log("value: ", value);
              setFormProduct({ ...formProduct, date: value });
            }}
            disabled={buyMeetingLoading}
          >
            <SelectTrigger>{formProduct.date}</SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-12-01T09:00:00Z07:00">
                1 Dec 2024, 9:00 AM
              </SelectItem>
              <SelectItem value="2024-12-01T10:00:00Z07:00">
                1 Dec 2024, 10:00 AM
              </SelectItem>
              <SelectItem value="2024-12-01T11:00:00Z07:00">
                1 Dec 2024, 11:00 AM
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-row items-center justify-between font-bold">
          <p>Price</p>
          <p>{formatCurrency(selectedProduct?.price || 0, "IDR")}</p>
        </div>
        <Button
          variant="primary"
          width="full"
          size="lg"
          disabled={buyMeetingLoading}
          loading={buyMeetingLoading}
          onClick={() => onSubmit()}
        >
          <p className="text-base">Schedule Meeting</p>
        </Button>
      </div>
    </div>
  );
};

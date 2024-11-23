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
import { addHours, format, parseISO } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { useState } from "react";

export const MeetingForm = () => {
  const { selectedProduct, setSelectedProduct } = useStoreState();
  const { buyMeeting, buyMeetingLoading } = useBuyMeeting();
  const [formProduct, setFormProduct] = useState({
    date: "2024-12-01T09:00:00Z07:00",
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

  const formatDateTime = (isoDate: string) => {
    const date = parseISO(isoDate);
    // const bangkokTime = addHours(date, 7); // Add 7 hours for GMT+7
    const formatted = format(date, "MMMM do, yyyy 'at' h:mm a");
    return formatted;
  };

  const dateOptions = [
    "2024-12-01T09:00:00Z07:00",
    "2024-12-01T10:00:00Z07:00",
    "2024-12-01T11:00:00Z07:00",
  ];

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
            <SelectTrigger>{formatDateTime(formProduct.date)}</SelectTrigger>
            <SelectContent>
              {dateOptions.map((date) => (
                <SelectItem value={date}>{formatDateTime(date)}</SelectItem>
              ))}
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

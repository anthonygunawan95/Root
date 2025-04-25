import { DatePicker } from "@/components";
import { useAvailableTimeSlots, useBuyMeeting, useStoreState } from "@/state";
import { useTracking } from "@/state/analytics/useTracking";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Button,
  formatCurrency,
  Input,
  parseRRule,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@setia/ui";
import { addHours, format, parseISO } from "date-fns";
import { useEffect, useState } from "react";

interface MeetingForm {
  date: Date | null;
  formattedDate: string;
  timeslot: string;
  email: string;
}
export const MeetingForm = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setOnSuccessPayment,
    setBuyMeetingParams,
    setPaymentPopupOpen,
    setProductType,
  } = useStoreState();

  // track product view
  const { trackProductView } = useTracking();
  useEffect(() => {
    const track = async () => {
      await trackProductView(selectedProduct?.ID);
    };

    track();
  }, [selectedProduct]);

  const { buyMeeting, buyMeetingLoading } = useBuyMeeting();
  const [formProduct, setFormProduct] = useState<MeetingForm>({
    date: null,
    timeslot: "",
    formattedDate: "",
    email: "",
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<{
    label: string;
    value: string;
  }>({
    label: "",
    value: "",
  });
  const [timeSlotOptions, setTimeSlotOptions] = useState<
    { label: string; value: string }[]
  >([]);

  // need to also get creator's booked time slots and disable them
  const { getAvailableTimeSlots, availableTimeSlotsLoading } =
    useAvailableTimeSlots();
  useEffect(() => {
    console.log("formProduct.date: ", formProduct.date);
    if (selectedProduct && formProduct.date) {
      getSelectedDayAvailableTimeSlots(
        selectedProduct.ID,
        format(formProduct.date, "yyyy-MM-dd") + "T00:00:00"
      );
    }
  }, [selectedProduct, formProduct.date]);
  const getSelectedDayAvailableTimeSlots = async (
    productID: string,
    date: string
  ) => {
    console.log("productID: ", productID, "date: ", date);
    try {
      const timeSlots = await getAvailableTimeSlots({
        productID: productID,
        date: date,
      });

      if (timeSlots.length === 0) {
        setSelectedTimeSlot({
          label: "No time slots available",
          value: "",
        });
        setTimeSlotOptions([]);
        return;
      }

      // generate options
      const timeSlotOptions: { label: string; value: string }[] = [];
      for (let i = 0; i < timeSlots.length; i++) {
        const byHour = timeSlots[i].split(":")[0];
        const byMinute = timeSlots[i].split(":")[1];
        const isAm = byHour < 12;
        const hour = byHour <= 12 ? byHour : byHour - 12;
        const minute = byMinute;
        const timeSlot = {
          label: `${hour}:${minute} ${isAm ? "AM" : "PM"}`,
          value: `${hour}:${minute}`,
        };
        timeSlotOptions.push(timeSlot);
      }
      setSelectedTimeSlot(timeSlotOptions[0]);
      setTimeSlotOptions(timeSlotOptions);
    } catch (e) {
      console.log(e);
    }
  };

  const onSubmit = async () => {
    try {
      if (selectedProduct && formProduct.date) {
        formProduct.timeslot = selectedTimeSlot.value;

        // check if am/pm
        if (selectedTimeSlot.label.includes("PM")) {
          var curTimeslot = formProduct.timeslot.split(":");
          curTimeslot[0] = (parseInt(curTimeslot[0]) + 12).toString();
          formProduct.timeslot = curTimeslot.join(":");
        }
        console.log("timeslot: ", formProduct.timeslot, selectedTimeSlot);
        formProduct.formattedDate = formatDateForBackend(
          formProduct.date!,
          formProduct.timeslot
        );
        console.log("formProduct: ", formProduct);
        setPaymentPopupOpen(true);
        setProductType("calendar");
        setBuyMeetingParams({
          productID: selectedProduct.ID,
          date: formProduct.formattedDate,
          email: formProduct.email,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const formatDateForBackend = (date: Date, timeSlot: string) => {
    console.log("date: ", date, "timeslot: ", timeSlot);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}T${timeSlot}:00`;
  };

  return (
    <>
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
          <p>{selectedProduct?.description}</p>
          <div className="flex flex-col gap-1">
            <DatePicker
              rrule={selectedProduct?.availability?.rrulePattern || ""}
              selectedDate={formProduct.date}
              setSelectedDate={(date: Date | null) =>
                setFormProduct({
                  ...formProduct,
                  date: date,
                })
              }
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-base">Time Slot (WIB Timezone)</p>
            <Select
              size="lg"
              width="full"
              value={selectedTimeSlot.value}
              onValueChange={(value) => {
                const timeSlot = timeSlotOptions.find(
                  (time) => time.value === value
                );
                if (!timeSlot) return;
                setSelectedTimeSlot(timeSlot);
              }}
              disabled={
                buyMeetingLoading ||
                timeSlotOptions.length === 0 ||
                formProduct.date === null ||
                availableTimeSlotsLoading
              }
            >
              <SelectTrigger>
                {availableTimeSlotsLoading
                  ? "Loading..."
                  : selectedTimeSlot.label}
              </SelectTrigger>
              <SelectContent>
                {timeSlotOptions.map((time) => (
                  <SelectItem value={time.value}>{time.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-base">Email</p>
            <Input
              type="email"
              value={formProduct.email}
              onChange={(e) =>
                setFormProduct({ ...formProduct, email: e.target.value })
              }
              disabled={buyMeetingLoading}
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
            disabled={
              buyMeetingLoading ||
              formProduct.date === null ||
              formProduct.email === ""
            }
            loading={buyMeetingLoading}
            onClick={() => onSubmit()}
          >
            <p className="text-base">Schedule Meeting</p>
          </Button>
        </div>
      </div>
    </>
  );
};

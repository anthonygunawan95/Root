import { useEffect, useMemo, useRef, useState } from "react";

import {
  Button,
  generateTimeSlotMap,
  parseRRule,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@setia/ui";
import { useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Store_Products } from "@/queries/generated/graphql";
import { useStoreState } from "@/state";

const months = [
  { label: "January", value: "1" },
  { label: "February", value: "2" },
  { label: "March", value: "3" },
  { label: "April", value: "4" },
  { label: "May", value: "5" },
  { label: "June", value: "6" },
  { label: "July", value: "7" },
  { label: "August", value: "8" },
  { label: "September", value: "9" },
  { label: "October", value: "10" },
  { label: "November", value: "11" },
  { label: "December", value: "12" },
];

const dates = [
  { day: "Sun", date: 5, available: 0, status: "Sold" },
  { day: "Mon", date: 6, available: 6, status: "6 available" },
  { day: "Tue", date: 7, available: 10, status: "10 available" },
  { day: "Wed", date: 8, available: 12, status: "12 available" },
  { day: "Thu", date: 9, available: 24, status: "24 available" },
  { day: "Fri", date: 10, available: 18, status: "18 available" },
  { day: "Sat", date: 11, available: 8, status: "8 available" },
  { day: "Sun", date: 12, available: 15, status: "15 available" },
  { day: "Mon", date: 13, available: 20, status: "20 available" },
];

interface Props {
  calendar: Store_Products;
}

const MeetingSection = ({ calendar }: Props) => {
  const { slug } = useParams();
  const {
    setSelectedProduct,
    selectedDate,
    setSelectedDate,
    selectedMonth,
    setSelectedMonth,
  } = useStoreState();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // display available dates
  const availableDates = useMemo(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    // Generate time slots for the current year
    const allTimeSlots = generateTimeSlotMap(
      parseRRule(calendar.availability?.rrulePattern || ""),
      currentYear
    );

    // Filter to only include current month and next 3 months
    const filteredTimeSlots: Record<string, any> = {};

    // Get all month names
    const monthNames = Object.keys(allTimeSlots);

    // Filter months to include only current and next 3 months
    for (let i = currentMonth; i < currentMonth + 3 && i < 12; i++) {
      const monthName = monthNames[i];
      if (monthName && allTimeSlots[monthName]) {
        // For current month, filter out past dates
        if (i === currentMonth) {
          const currentDay = currentDate.getDate();
          filteredTimeSlots[monthName] = {
            ...allTimeSlots[monthName],
            dates: allTimeSlots[monthName].dates.filter(
              (date) => date >= currentDay
            ),
          };
        } else {
          filteredTimeSlots[monthName] = allTimeSlots[monthName];
        }
      }
    }

    return filteredTimeSlots;
  }, [calendar.availability]);
  useEffect(() => {
    if (Object.keys(availableDates).length > 0) {
      setSelectedMonth(Object.keys(availableDates)[0]);

      if (availableDates[Object.keys(availableDates)[0]].dates.length > 0) {
        setSelectedDate(
          availableDates[Object.keys(availableDates)[0]].dates[0]
        );
      }
    }
  }, [availableDates]);
  const selectedMonthDates = useMemo(
    () => availableDates[selectedMonth],
    [availableDates, selectedMonth]
  );

  return (
    <>
      <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-4">
        <div className="bg-[#282828] text-white text-sm text-center py-1 md:py-1.5 rounded-full">
          Schedule a meeting with @{slug}
        </div>
      </div>

      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <h2 className="font-bold mb-4 text-2xl lg:text-3xl md:mb-6 text-center">
          {calendar.name}
        </h2>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-full rounded-full h-12 px-4">
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {Object.keys(availableDates).map((month) => (
                <SelectItem key={month} value={month}>
                  {month}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="relative px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 pb-3 scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {selectedMonthDates.dates.map((date: any, index: any) => (
              <div
                key={index}
                className={`
                  flex-shrink-0 flex flex-col gap-1 w-[calc(20%-3px)] !min-w-[80px]
                  rounded-lg p-2 text-center cursor-pointer border border-[#eaecf0]
                  ${
                    selectedDate === date
                      ? "bg-[#a27035] text-white"
                      : "bg-white"
                  }
                  ${date.status === "Sold" ? "opacity-70" : ""}
                `}
                onClick={() => {
                  setSelectedDate(date);
                  setSelectedProduct(calendar);
                }}
              >
                <div className="text-base font-medium">
                  {new Date(
                    new Date().getFullYear(),
                    Object.keys(availableDates).indexOf(selectedMonth),
                    date
                  ).toLocaleDateString("en-US", { weekday: "short" })}
                </div>
                <div className="text-4xl font-bold">{date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* <Button
          className="w-full mt-3 bg-[#a27035] text-white text-sm p-4"
          onClick={() => setSelectedProduct(calendar)}
        >
          {calendar.ctaText}
        </Button> */}
      </div>
    </>
  );
};

export default MeetingSection;

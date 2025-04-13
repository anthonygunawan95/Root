import { useRef, useState } from "react";

import { Button, Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@setia/ui";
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
]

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
]

interface Props {
  calendar: Store_Products
}

const MeetingSection = ({ calendar }: Props) => {
  const { slug } = useParams()
  const [_, setSelectedDate] = useState(1)
  const { setSelectedProduct } = useStoreState();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return

    const container = scrollContainerRef.current
    const scrollAmount = container.clientWidth * 0.8

    const targetPosition =
      direction === "left" ? container.scrollLeft - scrollAmount : container.scrollLeft + scrollAmount

    container.scrollTo({
      left: targetPosition,
      behavior: "smooth",
    })
  };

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
        <Select>
          <SelectTrigger className="w-full rounded-full">
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {months.map((month) => (
                <SelectItem key={month.value} value={month.value}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="relative px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 bg-white rounded-full shadow-md p-1 hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-gray-200"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-1.5 pb-3 scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {dates.map((date, index) => (
              <div
                key={index}
                className={`
                  flex-shrink-0 w-[calc(20%-3px)] min-w-[60px]
                  rounded-lg p-2 text-center cursor-pointer border border-[#eaecf0]
                  ${date.day === "Mon" && date.date === 6 ? "bg-[#a27035] text-white" : "bg-white"}
                  ${date.status === "Sold" ? "opacity-70" : ""}
                  transition-transform hover:scale-[1.02]
                `}
                onClick={() => setSelectedDate(date.date)}
              >
                <div className="text-xs font-medium">{date.day}</div>
                <div className="text-xl font-bold">{date.date}</div>
                <div className={`text-[10px] ${date.day === "Mon" && date.date === 6 ? "text-white" : "text-[#5f6980]"}`}>
                  {date.status}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 bg-white rounded-full shadow-md p-1 hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-gray-200"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-4 w-4 text-gray-600" />
          </button>
        </div>

        <Button className="w-full mt-3 bg-[#a27035] text-white text-sm p-4" onClick={() => setSelectedProduct(calendar)}>
          {calendar.ctaText}
        </Button>
      </div>
    </>
  );
}
 
export default MeetingSection;
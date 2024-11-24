import React, { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

type WeekDay = "MO" | "TU" | "WE" | "TH" | "FR" | "SA" | "SU";

interface Props {
  rrule: string;
  selectedDate: Date | null;
  setSelectedDate: (date: Date | null) => void;
}

export const DatePicker = (props: Props) => {
  const { rrule, selectedDate, setSelectedDate } = props;
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Set to start of day for comparison

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  // Parse BYDAY from RRULE
  const getAllowedDays = (rrule: string): WeekDay[] => {
    const byDayMatch = rrule.match(/BYDAY=([^;]+)/);
    return byDayMatch ? (byDayMatch[1].split(",") as WeekDay[]) : [];
  };

  // Convert JS day number (0-6) to RRULE day format
  const getWeekDay = (date: Date): WeekDay => {
    const days: WeekDay[] = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    return days[date.getDay()];
  };

  const allowedDays = getAllowedDays(rrule);

  // Generate calendar dates
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatMonth = (month: number, year: number): string => {
    return new Date(year, month).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });
  };

  const isDateDisabled = (date: Date): boolean => {
    // Check if date is before today
    if (date < today) return true;

    // Check if day is allowed by RRULE
    const dayName = getWeekDay(date);
    return !allowedDays.includes(dayName);
  };

  const dates = Array.from(
    { length: getDaysInMonth(currentYear, currentMonth) },
    (_, i) => {
      const date = new Date(currentYear, currentMonth, i + 1);
      return {
        date,
        isEnabled: !isDateDisabled(date),
      };
    }
  );

  const isPastMonth = (month: number, year: number): boolean => {
    if (year < today.getFullYear()) return true;
    if (year > today.getFullYear()) return false;
    return month < today.getMonth();
  };

  const isSameDate = (date1: Date, date2: Date): boolean => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  if (!rrule) return null;

  return (
    <div className="w-full p-4 border rounded-lg shadow-lg bg-white">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goToPreviousMonth}
          disabled={isPastMonth(currentMonth, currentYear)}
          className={`p-1 rounded-full 
            ${
              isPastMonth(currentMonth, currentYear)
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-100"
            }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-medium">
          {formatMonth(currentMonth, currentYear)}
        </span>
        <button
          onClick={goToNextMonth}
          className="p-1 rounded-full text-gray-600 hover:bg-gray-100"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-500"
          >
            {day}
          </div>
        ))}

        {/* Empty cells for days before the 1st */}
        {Array.from({
          length: new Date(currentYear, currentMonth, 1).getDay(),
        }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8" />
        ))}

        {dates.map(({ date, isEnabled }) => (
          <button
            key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
            onClick={() => isEnabled && setSelectedDate(date)}
            disabled={!isEnabled}
            className={`
              h-8 rounded-full text-sm
              ${
                isEnabled
                  ? "hover:bg-blue-100 cursor-pointer"
                  : "text-gray-300 cursor-not-allowed bg-gray-50"
              }
              ${
                selectedDate && isSameDate(selectedDate, date)
                  ? "bg-blue-500 text-white hover:bg-blue-600"
                  : ""
              }
            `}
          >
            {date.getDate()}
          </button>
        ))}
      </div>

      {selectedDate && (
        <div className="mt-4 text-center text-sm text-gray-600">
          Selected: {selectedDate.toLocaleDateString()}
        </div>
      )}
    </div>
  );
};

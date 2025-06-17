import { useEffect, useMemo, useRef, useState } from 'react'

import {
  Button,
  convertMonthToNumber,
  generateTimeSlotMap,
  parseRRule,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@setia/ui'
import { useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Store_Products } from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { format } from 'date-fns'

interface Props {
  calendar: Store_Products
}

const MeetingSection = ({ calendar }: Props) => {
  const { slug } = useParams()
  const {
    setSelectedProduct,
    selectedDate,
    setSelectedDate,
    selectedMonth,
    setSelectedMonth,
    setAvailableDates,
  } = useStoreState()
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // display available dates
  const availableDates = useMemo(() => {
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth()

    // Generate time slots for the current year
    const allTimeSlots = generateTimeSlotMap(
      parseRRule(calendar.availability?.rrulePattern || ''),
      currentYear
    )

    // Filter to only include current month and next 3 months
    const filteredTimeSlots: Record<string, any> = {}

    // Get all month names
    const monthNames = Object.keys(allTimeSlots)

    // Filter months to include only current and next 3 months
    for (let i = currentMonth; i < currentMonth + 3 && i < 12; i++) {
      const monthName = monthNames[i]
      if (monthName && allTimeSlots[monthName]) {
        // For current month, filter out past dates
        if (i === currentMonth) {
          const currentDay = currentDate.getDate()
          filteredTimeSlots[monthName] = {
            ...allTimeSlots[monthName],
            dates: allTimeSlots[monthName].dates.filter(
              (date) => date >= currentDay
            ),
          }
        } else {
          filteredTimeSlots[monthName] = allTimeSlots[monthName]
        }
      }
    }

    return filteredTimeSlots
  }, [calendar.availability])
  useEffect(() => {
    if (Object.keys(availableDates).length > 0) {
      setSelectedMonth(Object.keys(availableDates)[0])

      if (availableDates[Object.keys(availableDates)[0]].dates.length > 0) {
        setSelectedDate(availableDates[Object.keys(availableDates)[0]].dates[0])
      }
    }
    setAvailableDates(availableDates)
  }, [availableDates])
  console.log('availableDates: ', availableDates)
  const selectedMonthDates = useMemo(
    () => availableDates[selectedMonth],
    [availableDates, selectedMonth]
  )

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

      <div className="relative md:mb-10">
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 pb-3 scrollbar-hide scroll-smooth px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {selectedMonthDates.dates.map((date: any, index: any) => (
              <div
                key={index}
                className={`
                  flex-shrink-0 flex flex-col gap-1 w-[calc(20%-3px)] !min-w-[80px]
                  rounded-lg p-2 text-center cursor-pointer border border-[#eaecf0]
                  ${
                    selectedDate === date
                      ? 'bg-[#a27035] text-white'
                      : 'bg-white'
                  }
                  ${date.status === 'Sold' ? 'opacity-70' : ''}
                `}
                onClick={() => {
                  setSelectedDate(date)
                  setSelectedProduct(calendar)
                }}
              >
                <div className="text-base font-medium">
                  {format(
                    new Date(
                      new Date().getFullYear(),
                      convertMonthToNumber(selectedMonth),
                      date
                    ),
                    'eee'
                  )}
                </div>
                <div className="text-4xl font-bold">{date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default MeetingSection

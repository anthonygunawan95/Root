import { useEffect, useMemo, useRef } from 'react'
import { format, isAfter, parseISO, startOfDay } from 'date-fns'
import {
  Button,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@setia/ui'
import { useParams } from 'react-router-dom'
import { useStoreState } from '@/state'
import { Store_Products } from '@/queries/generated/graphql'
import { fromZonedTime } from 'date-fns-tz'

interface Props {
  calendar: Store_Products
}

const dayMap = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

const MeetingSection = ({ calendar }: Props) => {
  const { slug } = useParams()
  const {
    setSelectedProduct,
    selectedDate,
    setSelectedDate,
    selectedMonth,
    setSelectedMonth,
  } = useStoreState()
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const availableDates = useMemo(() => {
    const availability: Record<string, { from: string; to: string }[]> =
      calendar.availability?.availabilityJson ?? {}
    const start = parseISO(calendar.availability?.startDate ?? '')
    const end = parseISO(calendar.availability?.endDate ?? '')
    const timezone = calendar.availability?.timezone ?? 'UTC'

    const dateMap: Record<string, { month: string; dates: number[] }> = {}

    const now = startOfDay(fromZonedTime(new Date(), timezone))

    for (
      let d = new Date(start);
      !isAfter(d, end);
      d.setDate(d.getDate() + 1)
    ) {
      // Convert loop date `d` to local time in the given timezone
      const localDate = fromZonedTime(
        `${format(d, 'yyyy-MM-dd')}T00:00`,
        timezone
      )
      const dayStart = startOfDay(localDate)

      // Skip if the day is in the past
      if (isAfter(now, dayStart)) continue

      const weekday = dayMap[dayStart.getDay()] // local day of week
      const monthName = format(dayStart, 'MMMM')
      const dayNum = dayStart.getDate()

      if (!availability[weekday] || availability[weekday].length === 0) continue

      if (!dateMap[monthName]) {
        dateMap[monthName] = { month: monthName, dates: [] }
      }

      const hasValidSlot = availability[weekday].some(({ from, to }) => {
        const fromDate = fromZonedTime(
          `${format(dayStart, 'yyyy-MM-dd')}T${from}`,
          timezone
        )
        const toDate = fromZonedTime(
          `${format(dayStart, 'yyyy-MM-dd')}T${to}`,
          timezone
        )
        return fromDate < toDate
      })

      if (hasValidSlot) {
        dateMap[monthName].dates.push(dayNum)
      }
    }

    return dateMap
  }, [calendar.availability])

  useEffect(() => {
    if (Object.keys(availableDates).length > 0) {
      setSelectedMonth(Object.keys(availableDates)[0])
      const firstDate = availableDates[Object.keys(availableDates)[0]].dates[0]
      if (firstDate) setSelectedDate(firstDate)
    }
  }, [availableDates])

  const selectedMonthDates = useMemo(() => {
    return availableDates[selectedMonth]
  }, [availableDates, selectedMonth])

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
          >
            {selectedMonthDates?.dates.map((date, index) => {
              const fullDate = new Date(
                new Date().getFullYear(),
                new Date(`${selectedMonth} 1`).getMonth(),
                date
              )

              const isSelected = selectedDate === date

              return (
                <div
                  key={index}
                  className={`flex-shrink-0 flex flex-col gap-1 w-[calc(20%-3px)] !min-w-[80px]
              rounded-lg p-2 text-center cursor-pointer border border-[#eaecf0]
              ${isSelected ? 'bg-[#a27035] text-white' : 'bg-white'}`}
                  onClick={() => {
                    setSelectedDate(date)
                    setSelectedMonth(selectedMonth)
                    setSelectedProduct(calendar)
                  }}
                >
                  <div className="text-base font-medium">
                    {format(fullDate, 'eee')}
                  </div>
                  <div className="text-4xl font-bold">{date}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default MeetingSection

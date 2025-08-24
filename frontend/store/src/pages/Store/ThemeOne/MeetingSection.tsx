import { useEffect, useMemo, useRef } from 'react'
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
import { AvailableDate, useAvailableTimeSlots, useStoreState } from '@/state'
import { format, isAfter, parseISO, startOfDay } from 'date-fns'
import { fromZonedTime } from 'date-fns-tz'
import { tracker } from '@/utils/tracker'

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
    setAvailableDates,
    timeSlotOptions,
  } = useStoreState()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Track Meeting section view when it appears on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tracker.track('Product View', {
              product_id: calendar.ID,
              product_name: calendar.name,
              product_type: calendar.type,
              creator_slug: slug || '',
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [calendar.ID, calendar.name, calendar.type, slug])
  const availableDates = useMemo(() => {
    const availability: Record<string, { from: string; to: string }[]> =
      calendar.availability?.availabilityJson ?? {}
    const start = parseISO(calendar.availability?.startDate ?? '')
    const end = parseISO(calendar.availability?.endDate ?? '')
    const timezone = calendar.availability?.timezone ?? 'UTC'

    const dateMap: AvailableDate = {}

    const now = startOfDay(fromZonedTime(new Date(), timezone))

    for (
      let d = new Date(start);
      !isAfter(d, end);
      d.setDate(d.getDate() + 1)
    ) {
      const localDate = fromZonedTime(
        `${format(d, 'yyyy-MM-dd')}T00:00`,
        timezone
      )
      const dayStart = startOfDay(localDate)

      if (isAfter(now, dayStart)) continue

      const weekday = dayMap[dayStart.getDay()]
      const monthName = format(dayStart, 'MMMM')
      const dayNum = dayStart.getDate()

      const dayAvailability = availability[weekday]
      if (!dayAvailability || dayAvailability.length === 0) continue

      const validTimeSlots: string[] = []

      for (const { from, to } of dayAvailability) {
        const fromDate = fromZonedTime(
          `${format(dayStart, 'yyyy-MM-dd')}T${from}`,
          timezone
        )
        const toDate = fromZonedTime(
          `${format(dayStart, 'yyyy-MM-dd')}T${to}`,
          timezone
        )

        if (fromDate < toDate) {
          const interval = 30
          const temp = new Date(fromDate)

          while (temp < toDate) {
            validTimeSlots.push(format(temp, 'HH:mm'))
            temp.setMinutes(temp.getMinutes() + interval)
          }
        }
      }

      if (validTimeSlots.length > 0) {
        if (!dateMap[monthName]) {
          dateMap[monthName] = {
            dates: [],
            timeSlots: [],
          }
        }

        // Add unique date
        if (!dateMap[monthName].dates.includes(dayNum)) {
          dateMap[monthName].dates.push(dayNum)
        }

        // Merge time slots uniquely
        dateMap[monthName].timeSlots = Array.from(
          new Set([...dateMap[monthName].timeSlots, ...validTimeSlots])
        )
      }
    }

    return dateMap
  }, [calendar.availability])

  const { getSelectedDayAvailableTimeSlots } = useAvailableTimeSlots()
  useEffect(() => {
    const setDefaultDate = async (
      date: number,
      month: number,
      year: number
    ) => {
      var selectedDate = new Date(year, month, date)
      var isoDate = format(selectedDate, 'yyyy-MM-dd') + 'T00:00:00'

      while (true) {
        const timeSlots = await getSelectedDayAvailableTimeSlots(
          calendar.ID,
          isoDate,
          calendar.availability?.timezone ?? 'UTC'
        )

        // if timeslots is null/not available, then try next date
        if (timeSlots) {
          setSelectedMonth(format(selectedDate, 'MMMM'))
          setSelectedDate(selectedDate.getDate())
          break
        }

        // calculate the next date
        selectedDate.setDate(selectedDate.getDate() + 1)
        isoDate = format(selectedDate, 'yyyy-MM-dd') + 'T00:00:00'

        // check if next date is after available dates
        const nextDateMonth = format(selectedDate, 'MMMM')

        // check if next date month is in the available dates
        if (!availableDates[nextDateMonth]) {
          break
        }
      }
    }

    const months = Object.keys(availableDates)
    if (months.length > 0) {
      const firstMonth = months[0]

      // convert 'August' to 8
      const monthNumber = convertMonthToNumber(firstMonth)

      // get the first date of the first month
      const firstDate = availableDates[firstMonth]?.dates?.[0]

      setDefaultDate(firstDate, monthNumber, new Date().getFullYear()) // TODO: what if next month is new year?

      // const firstMonth = months[0]
      // setSelectedMonth(firstMonth)

      // const firstDate = availableDates[firstMonth]?.dates?.[0]
      // console.log('timeSlotOptions', timeSlotOptions)
      // if (firstDate) setSelectedDate(firstDate)
    }

    setAvailableDates(availableDates)
  }, [availableDates])

  const selectedMonthDates = useMemo(
    () => availableDates[selectedMonth],
    [availableDates, selectedMonth]
  )

  return (
    <div ref={sectionRef}>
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
            {selectedMonthDates?.dates?.map((date: number, index: number) => (
              <div
                key={index}
                className={`flex-shrink-0 flex flex-col gap-1 w-[calc(20%-3px)] !min-w-[80px]
                  rounded-lg p-2 text-center cursor-pointer border border-[#eaecf0]
                  ${
                    selectedDate === date
                      ? 'bg-[#a27035] text-white'
                      : 'bg-white'
                  }`}
                onClick={() => {
                  // Track date selection click
                  tracker.track('Product Click', {
                    product_id: calendar.ID,
                    product_name: calendar.name,
                    product_type: calendar.type,
                    creator_slug: slug || '',
                  })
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
    </div>
  )
}

export default MeetingSection

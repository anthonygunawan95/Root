import {
  format,
  parseISO,
  isAfter,
  isBefore,
  startOfDay,
  parse,
} from 'date-fns'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Button,
} from '@setia/ui'
import { Store_Products } from '@/queries/generated/graphql'
import { useAvailableTimeSlots, useStoreState } from '@/state'
import { useEffect, useMemo, useRef } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'

interface Props {
  calendar: Store_Products
}

const MeetingSection = ({ calendar }: Props) => {
  const { slug } = useParams()
  const {
    selectedProduct,
    setSelectedProduct,
    selectedDate,
    setSelectedDate,
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    selectedTimeSlot,
    setSelectedTimeSlot,
    timeSlotOptions,
    setTimeSlotOptions,
  } = useStoreState()
  const sectionRef = useRef<HTMLElement>(null)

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
              creator_slug: slug || ''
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

  const { getSelectedDayAvailableTimeSlots } = useAvailableTimeSlots()

  const timezone = calendar.availability?.timezone ?? 'UTC'
  const start = parseISO(calendar.availability?.startDate ?? '')
  const end = parseISO(calendar.availability?.endDate ?? '')
  const today = startOfDay(new Date())

  const allDates = useMemo(() => {
    const result: Date[] = []
    for (
      let d = new Date(start);
      !isAfter(d, end);
      d.setDate(d.getDate() + 1)
    ) {
      const date = new Date(d)
      if (!isBefore(startOfDay(date), today)) {
        result.push(date)
      }
    }
    return result
  }, [start, end])

  const availableYears = [...new Set(allDates.map((d) => d.getFullYear()))]

  const availableMonths = useMemo(() => {
    return [
      ...new Set(
        allDates
          .filter((d) => d.getFullYear() === Number(selectedYear))
          .map((d) => format(d, 'LLLL')) // full month name
      ),
    ]
  }, [selectedYear, allDates])

  const availableDays = useMemo(() => {
    return allDates
      .filter(
        (d) =>
          d.getFullYear() === Number(selectedYear) &&
          format(d, 'LLLL') === selectedMonth
      )
      .map((d) => d.getDate())
  }, [selectedYear, selectedMonth, allDates])

  // Initialize default date, month, year when allDates is ready
  useEffect(() => {
    if (
      allDates.length > 0 &&
      !selectedYear &&
      !selectedMonth &&
      !selectedDate
    ) {
      const initialDate = allDates[0]
      const initialYear = initialDate.getFullYear()
      const initialMonth = format(initialDate, 'LLLL')
      const initialDay = initialDate.getDate()

      setSelectedYear(initialYear.toString())
      setSelectedMonth(initialMonth)
      setSelectedDate(initialDay)
    }
  }, [allDates, selectedYear, selectedMonth, selectedDate])

  // Ensure selectedDate stays in sync with availableDays
  useEffect(() => {
    if (availableDays.length === 0) {
      setSelectedDate(0)
      return
    }

    if (!availableDays.includes(selectedDate)) {
      setSelectedDate(availableDays[0])
    }
  }, [availableDays, selectedDate])

  // Fetch time slots when selection changes
  useEffect(() => {
    if (selectedYear && selectedMonth && selectedDate) {
      const monthIndex = new Date(`${selectedMonth} 1`).getMonth()
      const date = new Date(Number(selectedYear), monthIndex, selectedDate)
      const isoDate = format(date, 'yyyy-MM-dd') + 'T00:00:00'
      const duration = calendar?.availability?.slotDuration ?? 30

      getSelectedDayAvailableTimeSlots(calendar.ID, isoDate, timezone, duration)
    }
  }, [selectedYear, selectedMonth, selectedDate])

  return (
    <section ref={sectionRef} className="px-4 pt-6 pb-10 bg-[#282828] text-white rounded-b-3xl mb-4">
      <h3 className="font-semibold text-center text-xl mb-2">
        Book a meeting now!
      </h3>
      <p className="text-sm text-center text-[#9d9fa1] mb-4">
        When are you available?
      </p>

      <div className="flex gap-2 mb-4">
        <Select
          value={String(selectedDate)}
          onValueChange={(v) => setSelectedDate(Number(v))}
        >
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12 font-bold text-2xl">
            <SelectValue placeholder="Day" />
          </SelectTrigger>
          <SelectContent>
            {availableDays.map((d) => (
              <SelectItem key={d} value={String(d)}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12 font-bold text-2xl">
            <SelectValue
              placeholder="Month"
              // display short form of selected full month
              defaultValue=""
            >
              {selectedMonth
                ? format(parse(selectedMonth, 'LLLL', new Date()), 'MMM')
                : 'Month'}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {availableMonths.map((m) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={String(selectedYear)}
          onValueChange={(v) => setSelectedYear(v)}
        >
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12 font-bold text-2xl">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            {availableYears.map((y) => (
              <SelectItem key={y} value={String(y)}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Select value={selectedTimeSlot} onValueChange={setSelectedTimeSlot}>
        <SelectTrigger className="w-full bg-white text-[#282828] rounded-lg px-4 h-12 mb-4 font-bold text-2xl">
          <SelectValue placeholder="Select Time Slot" />
        </SelectTrigger>
        <SelectContent>
          {timeSlotOptions.map((slot) => (
            <SelectItem key={slot.value} value={slot.value}>
              {slot.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        className="w-full mt-3 rounded-xl bg-[#a27035] text-white text-sm p-4"
        size="xl"
        onClick={() => {
          // Track Book button click
          tracker.track('Product Click', {
            product_id: calendar.ID,
            product_name: calendar.name,
            product_type: calendar.type,
            creator_slug: slug || '',
          })
          setSelectedProduct(calendar)
        }}
        disabled={!selectedTimeSlot}
      >
        {calendar?.ctaText ?? 'Book Now'}
      </Button>
    </section>
  )
}

export default MeetingSection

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
import { selectedDateAtom, useAvailableTimeSlots, useStoreState } from '@/state'
import { useEffect, useMemo, useRef } from 'react'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import { useAtom } from 'jotai'

interface Props {
  calendar: Store_Products
  isLast?: boolean
}

const MeetingSection = ({ calendar, isLast }: Props) => {
  const { slug } = useParams()
  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom)
  const {
    selectedProduct,
    setSelectedProduct,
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
    console.log('selectedDate', selectedDate[calendar.ID])
    if (!selectedDate[calendar.ID] || !selectedDate[calendar.ID].year) return []

    return [
      ...new Set(
        allDates
          .filter(
            (d) => d.getFullYear() === Number(selectedDate[calendar.ID].year)
          )
          .map((d) => format(d, 'LLLL')) // full month name
      ),
    ]
  }, [selectedDate, allDates])

  const availableDays = useMemo(() => {
    if (
      !selectedDate[calendar.ID] ||
      !selectedDate[calendar.ID].year ||
      !selectedDate[calendar.ID].month
    )
      return []

    return allDates
      .filter(
        (d) =>
          d.getFullYear() === Number(selectedDate[calendar.ID].year) &&
          format(d, 'LLLL') === selectedDate[calendar.ID].month
      )
      .map((d) => d.getDate())
  }, [selectedDate, allDates])

  // Initialize default date, month, year when allDates is ready
  useEffect(() => {
    if (
      !selectedDate[calendar.ID] ||
      !selectedDate[calendar.ID].year ||
      !selectedDate[calendar.ID].month ||
      !selectedDate[calendar.ID].date
    )
      return

    if (
      allDates.length > 0 &&
      !selectedDate[calendar.ID].year &&
      !selectedDate[calendar.ID].month &&
      !selectedDate
    ) {
      const initialDate = allDates[0]
      const initialYear = initialDate.getFullYear()
      const initialMonth = format(initialDate, 'LLLL')
      const initialDay = initialDate.getDate()

      setSelectedDate((prev) => ({
        ...prev,
        [calendar.ID]: {
          ...prev[calendar.ID],
          year: initialYear.toString(),
          month: initialMonth,
          date: initialDay,
        },
      }))
    }
  }, [allDates, selectedDate])

  // Ensure selectedDate stays in sync with availableDays
  useEffect(() => {
    if (!selectedDate[calendar.ID] || !selectedDate[calendar.ID].date) return

    if (availableDays.length === 0) {
      setSelectedDate((prev) => ({
        ...prev,
        [calendar.ID]: {
          ...prev[calendar.ID],
          date: 0,
        },
      }))
      return
    }

    if (!availableDays.includes(selectedDate[calendar.ID].date)) {
      setSelectedDate((prev) => ({
        ...prev,
        [calendar.ID]: {
          ...prev[calendar.ID],
          date: availableDays[0],
        },
      }))
    }
  }, [availableDays, selectedDate])

  // Fetch time slots when selection changes
  useEffect(() => {
    if (
      !selectedDate[calendar.ID] ||
      !selectedDate[calendar.ID].year ||
      !selectedDate[calendar.ID].month ||
      !selectedDate[calendar.ID].date
    )
      return
    if (
      selectedDate[calendar.ID].year &&
      selectedDate[calendar.ID].month &&
      selectedDate[calendar.ID].date
    ) {
      const monthIndex = new Date(
        `${selectedDate[calendar.ID].month} 1`
      ).getMonth()
      const date = new Date(
        Number(selectedDate[calendar.ID].year),
        monthIndex,
        selectedDate[calendar.ID].date
      )
      const isoDate = format(date, 'yyyy-MM-dd') + 'T00:00:00'
      const duration = calendar?.availability?.slotDuration ?? 30

      getSelectedDayAvailableTimeSlots(calendar.ID, isoDate, timezone, duration)
    }
  }, [selectedDate])

  if (!selectedDate[calendar.ID]) return null

  return (
    <section
      ref={sectionRef}
      className={`px-4 pt-6 pb-10 bg-[#282828] text-white ${
        isLast ? 'rounded-b-3xl' : ''
      }`}
    >
      <h3 className="font-semibold text-center text-xl mb-2">
        {calendar.name}
      </h3>
      <p className="text-sm text-center text-[#9d9fa1] mb-4">
        When are you available?
      </p>

      <div className="flex gap-2 mb-4">
        <Select
          value={String(selectedDate[calendar.ID].date)}
          onValueChange={(v) =>
            setSelectedDate((prev) => ({
              ...prev,
              [calendar.ID]: {
                ...prev[calendar.ID],
                date: Number(v),
              },
            }))
          }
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

        <Select
          value={selectedDate[calendar.ID].month}
          onValueChange={(v) =>
            setSelectedDate((prev) => ({
              ...prev,
              [calendar.ID]: {
                ...prev[calendar.ID],
                month: v,
              },
            }))
          }
        >
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12 font-bold text-2xl">
            <SelectValue
              placeholder="Month"
              // display short form of selected full month
              defaultValue=""
            >
              {selectedDate[calendar.ID].month
                ? format(
                    parse(selectedDate[calendar.ID].month, 'LLLL', new Date()),
                    'MMM'
                  )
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
          value={String(selectedDate[calendar.ID].year)}
          onValueChange={(v) =>
            setSelectedDate((prev) => ({
              ...prev,
              [calendar.ID]: {
                ...prev[calendar.ID],
                year: v,
              },
            }))
          }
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

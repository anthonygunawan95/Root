import { format, parseISO, isAfter } from 'date-fns'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Button,
} from '@setia/ui'
import { fromZonedTime } from 'date-fns-tz'
import { Store_Products } from '@/queries/generated/graphql'
import { useAvailableTimeSlots, useStoreState } from '@/state'
import { useEffect, useMemo, useState } from 'react'

interface Props {
  calendar: Store_Products
}

const MeetingSection = ({ calendar }: Props) => {
  const { setSelectedProduct } = useStoreState()
  const { getAvailableTimeSlots } = useAvailableTimeSlots()

  const timezone = calendar.availability?.timezone ?? 'UTC'
  const start = parseISO(calendar.availability?.startDate ?? '')
  const end = parseISO(calendar.availability?.endDate ?? '')

  const allDates = useMemo(() => {
    const result: Date[] = []
    for (
      let d = new Date(start);
      !isAfter(d, end);
      d.setDate(d.getDate() + 1)
    ) {
      result.push(new Date(d))
    }
    return result
  }, [start, end])

  const availableYears = [...new Set(allDates.map((d) => d.getFullYear()))]
  const [selectedYear, setSelectedYear] = useState(availableYears[0])

  const availableMonths = useMemo(() => {
    return [
      ...new Set(
        allDates
          .filter((d) => d.getFullYear() === selectedYear)
          .map((d) => format(d, 'MMM'))
      ),
    ]
  }, [selectedYear, allDates])
  const [selectedMonth, setSelectedMonth] = useState(availableMonths[0])

  const availableDays = useMemo(() => {
    return allDates
      .filter(
        (d) =>
          d.getFullYear() === selectedYear && format(d, 'MMM') === selectedMonth
      )
      .map((d) => d.getDate())
  }, [selectedYear, selectedMonth, allDates])
  const [selectedDay, setSelectedDay] = useState(availableDays[0])

  const [timeSlotOptions, setTimeSlotOptions] = useState<string[]>([])
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('')

  const selectedDate = useMemo(() => {
    return new Date(`${selectedYear}-${selectedMonth}-01`)
  }, [selectedYear, selectedMonth])

  useEffect(() => {
    if (selectedYear && selectedMonth && selectedDay) {
      const monthIndex = new Date(`${selectedMonth} 1`).getMonth()
      const date = new Date(selectedYear, monthIndex, selectedDay)
      const isoDate = format(date, 'yyyy-MM-dd') + 'T00:00:00'

      getAvailableTimeSlots({
        productID: calendar.ID,
        date: isoDate,
      }).then((slots) => {
        setTimeSlotOptions(slots)
        setSelectedTimeSlot(slots[0] ?? '')
      })
    }
  }, [selectedYear, selectedMonth, selectedDay])

  return (
    <section className="px-4 pt-6 pb-10 bg-[#282828] text-white rounded-b-3xl mb-4">
      <h3 className="font-semibold text-center text-xl mb-2">
        Book a meeting now!
      </h3>
      <p className="text-sm text-center text-[#9d9fa1] mb-4">
        When are you available?
      </p>

      <div className="flex gap-2 mb-4">
        <Select
          value={String(selectedDay)}
          onValueChange={(v) => setSelectedDay(Number(v))}
        >
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12">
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
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12">
            <SelectValue placeholder="Month" />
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
          onValueChange={(v) => setSelectedYear(Number(v))}
        >
          <SelectTrigger className="flex-1 bg-white text-[#282828] rounded-lg px-4 h-12">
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
        <SelectTrigger className="w-full bg-white text-[#282828] rounded-lg px-4 h-12 mb-4">
          <SelectValue placeholder="Select Time Slot" />
        </SelectTrigger>
        <SelectContent>
          {timeSlotOptions.map((slot) => (
            <SelectItem key={slot} value={slot}>
              {slot}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        className="w-full mt-3 rounded-xl bg-[#a27035] text-white text-sm p-4"
        size="xl"
        onClick={() => setSelectedProduct(calendar)}
        disabled={!selectedTimeSlot}
      >
        {calendar?.ctaText ?? 'Book Now'}
      </Button>
    </section>
  )
}

export default MeetingSection

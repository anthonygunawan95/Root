import { Store_Products } from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { Button, generateTimeSlotMap, parseRRule } from '@setia/ui'
import { useEffect, useMemo } from 'react'

interface Props {
  calendar: Store_Products
}

const MeetingSection = ({ calendar }: Props) => {
  const {
    setSelectedProduct,
    selectedDate,
    setSelectedDate,
    selectedMonth,
    setSelectedMonth,
    setAvailableDates,
  } = useStoreState()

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
    <section className="px-4 pt-6 pb-10 bg-[#282828] text-white rounded-b-3xl mb-4">
      <h3 className="font-semibold text-center text-xl mb-2">
        {calendar?.name}
      </h3>
      <p className="text-sm text-center text-[#9d9fa1] mb-2">
        {calendar?.description}
      </p>

      <div className="flex gap-2 mt-4">
        <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
          <span className="text-lg font-medium text-[#282828]">10</span>
          <div className="text-xs text-[#282828]">Day</div>
        </div>
        <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
          <span className="text-lg font-medium text-[#282828]">Apr</span>
          <div className="text-xs text-[#282828]">Month</div>
        </div>
        <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
          <span className="text-lg font-medium text-[#282828]">25</span>
          <div className="text-xs text-[#282828]">Year</div>
        </div>
      </div>

      <div className="border border-[#444444] bg-white rounded-lg p-3 text-center mt-3">
        <span className="text-lg font-medium text-[#282828]">
          10:30 PM — 11:00 PM
        </span>
        <div className="text-xs text-[#282828]">Time</div>
      </div>

      <Button
        className="w-full mt-3 rounded-xl bg-[#a27035] text-white text-sm p-4"
        size="xl"
        onClick={() => setSelectedProduct(calendar)}
      >
        {calendar?.ctaText}
      </Button>
    </section>
  )
}

export default MeetingSection

import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import {
  _availableDatesAtom,
  AvailableDate,
  SelectedDate,
  selectedDateAtom,
  useAvailableTimeSlots,
  useStoreState,
} from '@/state'
import * as motion from 'motion/react-client'
import { format, isAfter, parseISO, set, startOfDay } from 'date-fns'
import { useEffect, useMemo } from 'react'
import { fromZonedTime } from 'date-fns-tz'
import { convertMonthToNumber } from '@setia/ui'
import { useAtom, useSetAtom } from 'jotai'

const dayMap = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

export const MeetingSectionWrapper = ({
  MeetingSectionComponent,
}: {
  MeetingSectionComponent: React.ComponentType<{
    calendar: Store_Products
    isLast?: boolean
  }>
}) => {
  const { store, setAvailableDates } = useStoreState()
  const setSelectedDate = useSetAtom(selectedDateAtom)

  const calendars = useMemo(
    () =>
      store?.products?.filter(
        (val) => val.type === 'calendar' && val.status === ProductStatus.Active
      ),
    [store]
  )

  // given all calendars, calculate their available dates
  useEffect(() => {
    if (!calendars) return

    const calendarAvailableDates: { [key: string]: AvailableDate } = {}

    for (const calendar of calendars) {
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

      calendarAvailableDates[calendar.ID] = dateMap
    }
    setAvailableDates(calendarAvailableDates)
    // return calendarAvailableDates
  }, [calendars])

  const [availableDates] = useAtom(_availableDatesAtom)
  // given each calendar's available dates, figure out what's the first available date to be set by default
  const { getSelectedDayAvailableTimeSlots } = useAvailableTimeSlots()
  useEffect(() => {
    if (!availableDates) return
    if (!calendars) return

    const getDefaultDate = async (
      calendar: any,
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
          return {
            date: selectedDate.getDate(),
            month: format(selectedDate, 'MMMM'),
          }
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

    const setDefaultAvailableDates = async () => {
      let selectedDate: { [key: string]: SelectedDate } = {}
      for (const calendar of calendars) {
        const _availableDates = availableDates[calendar.ID]
        const months: any = Object.keys(_availableDates)
        if (months.length > 0) {
          const firstMonth = months[0]

          // convert 'August' to 8
          const monthNumber = convertMonthToNumber(firstMonth)

          // get the first date of the first month
          const firstDate = _availableDates[firstMonth]?.dates?.[0]

          const _date = await getDefaultDate(
            calendar,
            firstDate,
            monthNumber,
            new Date().getFullYear()
          ) // TODO: what if next month is new year?
          selectedDate[calendar.ID] = {
            date: firstDate,
            month:
              _date?.month ||
              new Date().toLocaleString('default', { month: 'long' }),
            year: new Date().toLocaleString('default', { year: 'numeric' }),
          }
        }
      }
      setSelectedDate(selectedDate)
    }

    setDefaultAvailableDates()
  }, [availableDates])

  return (
    <>
      {calendars &&
        calendars.map((calendar, index) => (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, transition: { duration: 1 } }}
            key={calendar.ID}
          >
            <MeetingSectionComponent
              calendar={calendar as Store_Products}
              isLast={index === calendars.length - 1}
            />
          </motion.div>
        ))}
    </>
  )
}

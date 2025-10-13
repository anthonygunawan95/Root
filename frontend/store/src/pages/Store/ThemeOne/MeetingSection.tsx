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
import {
  _availableDatesAtom,
  AvailableDate,
  selectedDateAtom,
  useAvailableTimeSlots,
  useStoreState,
} from '@/state'
import { format, isAfter, parseISO, startOfDay } from 'date-fns'
import { fromZonedTime } from 'date-fns-tz'
import { tracker } from '@/utils/tracker'
import { useAtom } from 'jotai'

interface Props {
  calendar: Store_Products
}

const dayMap = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

const MeetingSection = ({ calendar }: Props) => {
  const { slug } = useParams()
  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom)
  const [availableDates, setAvailableDates] = useAtom(_availableDatesAtom)
  const { setSelectedProduct, timeSlotOptions } = useStoreState()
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

  const selectedMonthDates = useMemo(() => {
    if (!selectedDate[calendar.ID] || !availableDates[calendar.ID]) return
    const _selectedDate = selectedDate[calendar.ID]
    const _availableDates = availableDates[calendar.ID]
    return _availableDates[_selectedDate.month]
  }, [calendar.ID, selectedDate, availableDates])

  if (!selectedMonthDates) return null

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
        <Select
          value={selectedDate[calendar.ID].month}
          onValueChange={(value: string) => {
            setSelectedDate((prev) => ({
              ...prev,
              [calendar.ID]: {
                // @ts-ignore
                ...prev[calendar.ID],
                month: value,
              },
            }))
          }}
        >
          <SelectTrigger className="w-full rounded-full h-12 px-4">
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {Object.keys(availableDates[calendar.ID]).map((month) => (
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
                    selectedDate[calendar.ID].date === date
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
                  setSelectedDate((prev) => ({
                    ...prev,
                    [calendar.ID]: {
                      ...prev[calendar.ID],
                      date: date,
                    },
                  }))
                  setSelectedProduct(calendar)
                }}
              >
                <div className="text-base font-medium">
                  {format(
                    new Date(
                      new Date().getFullYear(),
                      convertMonthToNumber(selectedDate[calendar.ID].month),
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

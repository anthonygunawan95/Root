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
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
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

export const CalendarSection = ({ calendar }: Props) => {
  const { slug } = useParams()
  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom)
  const [availableDates, setAvailableDates] = useAtom(_availableDatesAtom)
  const { setSelectedProduct } = useStoreState()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Track Meeting section view when it appears on screen
  useEffect(() => {
    if (!calendar) return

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
  }, [calendar?.ID, calendar?.name, calendar?.type, slug])

  const selectedMonthDates = useMemo(() => {
    if (!selectedDate[calendar.ID] || !availableDates[calendar.ID]) return
    const _selectedDate = selectedDate[calendar.ID]
    const _availableDates = availableDates[calendar.ID]
    return _availableDates[_selectedDate.month]
  }, [calendar.ID, selectedDate, availableDates])

  if (!calendar || !selectedMonthDates) return null

  return (
    <div ref={sectionRef} className="bg-[#D6F9D7] py-12 rounded-3xl">
      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <h2 className="font-bold mb-4 text-2xl lg:text-3xl md:mb-6 text-center">
          {calendar.name}
        </h2>
      </div>

      <div className="relative md:mb-10">
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-2 pb-3 scrollbar-hide scroll-smooth px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {selectedMonthDates.dates?.map((date: number, index: number) => (
              <div
                key={index}
                className={`flex-shrink-0 flex flex-col gap-1 rounded-full
                  p-2 text-center cursor-pointer
                  ${
                    selectedDate[calendar.ID].date === date
                      ? 'bg-[#73DA7A]'
                      : ''
                  }`}
                onClick={() => {
                  // Track date selection click
                  tracker.track('Product Click', {
                    product_id: calendar?.ID,
                    product_name: calendar?.name,
                    product_type: calendar?.type,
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
                <div className="text-base font-medium mb-2">
                  {
                    format(
                      new Date(
                        new Date().getFullYear(),
                        convertMonthToNumber(selectedDate[calendar.ID].month),
                        date
                      ),
                      'eee'
                    )[0]
                  }
                </div>
                <div className="text-xl font-bold bg-white rounded-full w-10 h-10 flex items-center justify-center">
                  {date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

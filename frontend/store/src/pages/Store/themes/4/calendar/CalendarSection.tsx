import { useEffect, useMemo, useRef } from 'react'
import {
  Button,
  classNames,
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
  const {
    setSelectedProduct,
    timeSlotOptions,

    store,
  } = useStoreState()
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

  console.log('selectedMonthDates', selectedMonthDates)

  if (!calendar || !selectedMonthDates) return null

  return (
    <div ref={sectionRef}>
      <div className="px-6 mb-6">
        <h2 className="font-bold mb-4 text-4xl text-white">{calendar.name}</h2>
      </div>

      <div className="relative md:mb-10">
        <div className="relative">
          <div className="px-6 mb-6">
            <p className="text-white text-lg font-bold">
              {selectedDate[calendar.ID].month} {format(new Date(), 'yyyy')}
            </p>
          </div>
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-1 pb-3 scrollbar-hide scroll-smooth px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {selectedMonthDates?.dates?.map((date: number, index: number) => (
              <div
                key={index}
                className={`flex-shrink-0 flex flex-col gap-1 rounded-full
                  p-2 text-center cursor-pointer
                  ${selectedDate[calendar.ID].date === date ? '' : ''}`}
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
                <div className="text-base font-medium mb-2 text-white/70">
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
                <div
                  className={classNames(
                    'text-xl font-bold w-10 h-10 flex items-center justify-center',
                    selectedDate[calendar.ID].date === date
                      ? 'bg-white rounded-lg'
                      : 'text-white'
                  )}
                >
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

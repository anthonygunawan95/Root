import { DateRange, DayClickEventHandler, DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import './DateRangePicker.css'
import { subDays } from 'date-fns'
import { useCallback, useState } from 'react'
import { useWindowSize } from '../../hooks'

interface Props {
  dateRange: DateRange
  onDateChange: (dateRange: DateRange) => void
  className?: string
  closePicker: () => void
  color?: string
}

export const DateRangePicker = (props: Props) => {
  const { onDateChange, dateRange, className = '', closePicker } = props
  const { width } = useWindowSize()
  const [count, setCount] = useState(0)

  const now = new Date()
  const [month, setMonth] = useState(
    new Date(now.getFullYear(), now.getMonth() - 1, 1)
  )

  const handleDayClick: DayClickEventHandler = useCallback(
    (day) => {
      // if first click, then set start date and reset end date
      if (count === 0) {
        setCount(1)
        onDateChange({ from: day, to: undefined })
        return
      }

      // if second click, then set end date
      if (count === 1) {
        setCount(0)

        // check if the end date is before the start date
        if (dateRange && dateRange.from) {
          if (day < dateRange.from) {
            onDateChange({ from: day, to: dateRange.from })
            closePicker()
            return
          }
        }

        // set the date range from start date - end date
        onDateChange({ from: dateRange.from, to: day })

        // close the picker
        closePicker()

        return
      }
    },
    [count, dateRange.from, onDateChange, closePicker]
  )

  return (
    <div className={className}>
      <DayPicker
        styles={{
          caption: { color: props.color ? props.color : '#8B61FE' },
        }}
        mode="range"
        selected={dateRange}
        onDayClick={handleDayClick}
        month={month}
        onMonthChange={setMonth}
        fromDate={subDays(now, 365)}
        toDate={now}
        numberOfMonths={width < 650 ? 1 : 2}
        showOutsideDays
      />
    </div>
  )
}

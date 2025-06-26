import { CalendarIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'
import { DateRangePicker } from './DateRangePicker'
import { DateRange as RDPDateRange } from 'react-day-picker'
import { format } from 'date-fns'
import { classNames } from '../../utility'
import 'react-day-picker/dist/style.css'

interface DateRange extends RDPDateRange {}
interface Props {
  dateRange: DateRange
  onDateChange: (dateRange: DateRange) => void
  className?: string
  color?: string
}

const Z_BACKDROP = 2147483640
export const DateRangeButton = (props: Props) => {
  const { dateRange, onDateChange } = props
  const [pickerVisible, setPickerVisible] = useState(false)

  return (
    <div className="relative flex items-center justify-center">
      <button
        className={classNames(
          'ml-auto flex items-center rounded-full border-2 px-4 py-2 text-sm text-white z-10',
          props.color ? `hover:text-[${props.color}]` : ' hover:text-[#8B61FE]'
        )}
        style={{
          borderColor: props.color ? props.color : '#5D39C0',
        }}
        onClick={() => {
          setPickerVisible(!pickerVisible)
        }}
      >
        <CalendarIcon className="mr-2 h-5 w-5 shrink-0" aria-hidden="true" />
        <span>
          {format(dateRange.from || new Date(), 'MMM dd yyyy')} -{' '}
          {dateRange.to ? format(dateRange.to, 'MMM dd yyyy') : ''}
        </span>
      </button>
      {pickerVisible && (
        <div
          className="absolute right-0 top-12 rounded-lg border-2 border-solid bg-neutral-900 shadow-lg"
          style={{
            zIndex: Z_BACKDROP + 2,
            borderColor: props.color ? props.color : '#5D39C0',
          }}
        >
          <DateRangePicker
            dateRange={dateRange}
            onDateChange={onDateChange}
            closePicker={() => {
              setPickerVisible(false)
            }}
            color={props.color}
          />
        </div>
      )}
      {pickerVisible && (
        <div
          className="bg-black fixed inset-0 h-screen w-screen bg-opacity-50"
          style={{ zIndex: Z_BACKDROP }}
          onClick={() => {
            setPickerVisible(false)
          }}
        />
      )}
    </div>
  )
}

export { DateRange }

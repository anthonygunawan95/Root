import { useEffect, useState } from 'react'
import {
  Button,
  DateRange,
  DateRangeFormField,
  FormControl,
  Select,
  SelectContent,
  SelectFormField,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@setia/ui'
import useProductForm from '../hooks/useProductForm'
import { Info, Plus, Trash, Trash2 } from 'lucide-react'
import { addDays, addMonths } from 'date-fns'
import { useFieldArray } from 'react-hook-form'
import { ProductFormType } from '../constants'
import { getTimezonesList } from '@/features/calendars/functions'

const DAYS = [
  { label: 'Monday', value: 'MO' },
  { label: 'Tuesday', value: 'TU' },
  { label: 'Wednesday', value: 'WE' },
  { label: 'Thursday', value: 'TH' },
  { label: 'Friday', value: 'FR' },
  { label: 'Saturday', value: 'SA' },
  { label: 'Sunday', value: 'SU' },
]

const getTimeOptions = () => {
  const slots: string[] = []
  for (let minutes = 0; minutes < 24 * 60; minutes += 15) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    slots.push(
      `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
    )
  }
  return slots
}

type CalendarFormProps = {
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}

export default function CalendarForm({ form, formType }: CalendarFormProps) {
  const [isDurationAvailable, setIsDurationAvailable] = useState(false)

  const duration = form.watch('duration')

  const timeOptions = getTimeOptions()
  const timeItems = timeOptions.map((t) => ({ label: t, value: t }))

  const fieldArrays = DAYS.reduce((acc, day) => {
    acc[day.value] = useFieldArray({
      control: form.control,
      name: `availability.${day.value}` as const,
    })
    return acc
  }, {} as Record<string, ReturnType<typeof useFieldArray<ProductFormType>>>)

  useEffect(() => {
    setIsDurationAvailable(!!duration)
  }, [duration])

  return (
    <div
      className={`${
        !isDurationAvailable && 'opacity-50 pointer-events-none'
      } self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-4 overflow-hidden`}
    >
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
        Session Availability
      </div>
      <div className="self-stretch flex flex-col justify-start items-start">
        <div className="w-[524px] justify-start text-zinc-800 text-base font-semibold leading-relaxed">
          Available Dates
        </div>
        <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
          Choose the start and end dates for when this calendar is open for
          bookings. You can update this anytime.
        </div>
      </div>
      <div className="space-y-2 w-full">
        <DateRangeFormField
          name="dateRange"
          label="Select availability"
          calendarProps={{
            disabled: {
              before: addDays(new Date(), 2),
              after: new Date(new Date().setMonth(new Date().getMonth() + 6)),
            },
          }}
        />
        <SelectFormField
          name="timezone"
          label="Timezone"
          width="full"
          className="w-full flex-1"
          placeholder="Select timezone"
          items={getTimezonesList()}
        />
        <div className="self-stretch inline-flex justify-start items-center gap-2">
          <Info className="w-4 h-4 text-zinc-800" />
          <div className="flex-1 justify-start text-zinc-800 text-base font-normal leading-relaxed">
            Bookings can only be made up to 6 months ahead.
          </div>
        </div>
      </div>
      <div className="self-stretch flex flex-col justify-start items-start gap-1">
        <div className="justify-start text-zinc-800 text-base font-semibold leading-relaxed">
          Set your weekly hours
        </div>
        <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
          Only show the times you’re really available — your calendar, your
          pace.
        </div>

        {form.formState.errors?.availability?.message && (
          // @ts-expect-error
          <div className="text-red-500 text-sm font-medium" name="availability">
            At least one availability slot is required
          </div>
        )}
      </div>
      <div className="space-y-4 mt-4">
        {DAYS.map((day) => {
          const arrayHelpers = fieldArrays[day.value]
          return (
            <div key={day.value} className="flex flex-col gap-2">
              <div className="inline-flex items-start gap-4">
                <div className="w-28 text-base font-bold text-zinc-800">
                  {day.label}
                </div>
                <div className="flex flex-col gap-2">
                  {arrayHelpers.fields.length === 0 ? (
                    <div className="flex items-center gap-2">
                      <div className="w-[220px] h-10 px-4 bg-gray-100 rounded-xl flex items-center justify-center">
                        <span className="text-slate-400 text-sm font-semibold">
                          Unavailable
                        </span>
                      </div>
                      <Trash2 className="w-5 h-5 invisible" />
                    </div>
                  ) : (
                    arrayHelpers.fields.map((_, index) => {
                      const slotError =
                        form.formState.errors?.availability?.[day.value]?.[
                          index
                        ]?.message
                      return (
                        <div key={index} className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2">
                              <SelectFormField
                                name={`availability.${day.value}.${index}.from`}
                                placeholder="From"
                                items={timeItems}
                                className="w-24"
                              />
                              <div className="w-3 h-0.5 bg-gray-500" />
                              <SelectFormField
                                name={`availability.${day.value}.${index}.to`}
                                placeholder="To"
                                items={timeItems}
                                className="w-24"
                              />
                            </div>
                            <Trash2
                              className="text-gray-500 w-5 h-5 cursor-pointer hover:opacity-80"
                              onClick={() => arrayHelpers.remove(index)}
                            />
                          </div>
                          {slotError && (
                            <div
                              className="text-sm text-red-500 font-medium pl-1"
                              // @ts-expect-error
                              name={`availability.${day.value}.${index}`}
                            >
                              {slotError}
                            </div>
                          )}
                        </div>
                      )
                    })
                  )}
                </div>
                <Button
                  type="button"
                  onClick={() =>
                    arrayHelpers.append({
                      from: '09:00',
                      to: '17:00',
                    })
                  }
                  className="p-1 rounded-full w-5 h-5 mt-3 ml-4 flex justify-center items-center gap-2 overflow-hidden bg-green-700"
                >
                  <Plus className="text-white w-4 h-4" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

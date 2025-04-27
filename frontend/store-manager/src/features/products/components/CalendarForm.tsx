import { useEffect, useState } from 'react'
import {
  MultiSelectFormField,
  SelectFormField,
  SelectFormFieldProps,
} from '@setia/ui'
import { UseFormReturn } from 'react-hook-form'
import useProductForm from '../hooks/useProductForm'

const DAYS = [
  { label: 'Monday', value: 'MO' },
  { label: 'Tuesday', value: 'TU' },
  { label: 'Wednesday', value: 'WE' },
  { label: 'Thursday', value: 'TH' },
  { label: 'Friday', value: 'FR' },
  { label: 'Saturday', value: 'SA' },
  { label: 'Sunday', value: 'SU' },
]

const DURATIONS = [
  { label: '15 minutes', value: '15m' },
  { label: '30 minutes', value: '30m' },
  { label: '1 hour', value: '1h' },
]

const TIME_OPTIONS_15M = Array.from({ length: 24 * 4 }, (_, i) => {
  const hour = Math.floor(i / 4)
  const minute = (i % 4) * 15
  return `${hour}:${minute.toString().padStart(2, '0')}`
})

const TIME_OPTIONS_30M = Array.from({ length: 24 * 2 }, (_, i) => {
  const hour = Math.floor(i / 2)
  const minute = (i % 2) * 30
  return `${hour}:${minute.toString().padStart(2, '0')}`
})

const TIME_OPTIONS_1H = Array.from({ length: 24 }, (_, i) => `${i}:00`)

type CalendarFormProps = {
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}

const getTimeOptions = (duration: string) => {
  switch (duration) {
    case '15m':
      return TIME_OPTIONS_15M
    case '30m':
      return TIME_OPTIONS_30M
    case '1h':
    default:
      return TIME_OPTIONS_1H
  }
}

export default function CalendarForm({ form, formType }: CalendarFormProps) {
  const [duration, setDuration] = useState('1h')

  const fromOptions = getTimeOptions(duration)
  const toOptions = getTimeOptions(duration)

  useEffect(() => {
    if (formType === 'update') return
    form.setValue('days', ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'])
    form.setValue('duration', '1h')
    form.setValue('from', '8:00')
    form.setValue('to', '17:00')
  }, [])

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Your Availability</h2>

      <MultiSelectFormField
        name="days"
        label="Day of the week"
        placeholder="Select days of the week"
        width="full"
        required
        items={DAYS}
      />

      <SelectFormField
        name="duration"
        label="Duration"
        items={DURATIONS}
        required
        width="full"
        onChangeFieldValue={(duration) => setDuration(duration)}
      />

      <div className="grid grid-cols-2 gap-3">
        <SelectFormField
          name="from"
          label="From"
          items={fromOptions.map((t) => ({ label: t, value: t }))}
          required
          width="full"
        />

        <SelectFormField
          name="to"
          label="To"
          items={toOptions.map((t) => ({ label: t, value: t }))}
          required
          width="full"
        />
      </div>
    </div>
  )
}

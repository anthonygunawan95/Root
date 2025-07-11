import {
  addYears,
  format,
  formatISO,
  FormatOptions,
  isValid,
  parse,
  parseISO,
  subYears,
} from 'date-fns'
import { enUS } from 'date-fns/locale'
import { CalendarIcon } from 'lucide-react'
import React from 'react'
import { DateFormatter, DayPickerSingleProps } from 'react-day-picker'
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form'

import { Calendar } from '../Calendar'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Input,
  Button,
} from '../../primitives'

import { classNames } from '../../utility'
import RequiredLabel from './RequiredLabel'

export type DatePickerFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = Omit<
  DayPickerSingleProps,
  'mode' | 'selected' | 'onChange' | 'onSelect'
> & {
  name: TName
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  disabled?: boolean
  hasValueChangedFeedback?: boolean
  defaultSelection?: string
  minDate?: Date
  maxDate?: Date
  onChangeFieldValue?: (date?: Date) => void
}

const formatCaption: DateFormatter = (date) =>
  format(date, 'MMM yyyy', { locale: enUS })

function formatDate(
  date: string | Date | null,
  {
    withDayOfWeek = false,
    option = { locale: enUS },
    fallback = '',
  }: {
    withDayOfWeek?: boolean
    option?: FormatOptions
    fallback?: string
  } = {}
) {
  if (!date) {
    return fallback
  }
  try {
    const dateObj =
      typeof date === 'string' ? parse(date, 'yyyy-MM-dd', new Date()) : date
    const formatStr = withDayOfWeek ? 'PPPP' : 'PP'
    return format(dateObj, formatStr, option)
  } catch (error) {
    return fallback
  }
}

export function DatePickerFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  placeholder,
  description,
  required,
  disabled,
  hasValueChangedFeedback,
  defaultSelection,
  minDate = subYears(new Date(), 10),
  maxDate = addYears(new Date(), 10),
  onChangeFieldValue,
  className,
  ...props
}: DatePickerFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({ field }) => {
        const selectedDate =
          typeof field.value === 'string' && isValid(parseISO(field.value))
            ? parseISO(field.value)
            : undefined
        return (
          <FormItem>
            {label && (
              <FormLabel>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <Popover>
              <div className="relative w-full">
                <PopoverTrigger className="w-full" asChild name={name}>
                  <FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={disabled}
                      className={classNames(
                        'w-[280px] justify-start text-left font-normal bg-transparent border-neutral-300 px-4 py-3 h-auto',
                        !selectedDate && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? (
                        format(selectedDate, 'dd/MM/yyyy')
                      ) : (
                        <span>{placeholder}</span>
                      )}
                    </Button>
                  </FormControl>
                </PopoverTrigger>
              </div>

              <PopoverContent
                onOpenAutoFocus={(event) => {
                  event.preventDefault()
                }}
                className="w-auto p-0"
                align="start"
              >
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => {
                    if (date) {
                      field.onChange(format(date, "yyyy-MM-dd'T'00:00:00"))
                    } else {
                      field.onChange('')
                    }
                  }}
                />
              </PopoverContent>
            </Popover>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

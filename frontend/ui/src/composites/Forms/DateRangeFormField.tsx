import { FieldPath, FieldValues, useFormContext } from 'react-hook-form'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'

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
  Button,
} from '../../primitives'
import { Calendar } from '../../composites'

import { classNames } from '../../utility'

import RequiredLabel from './RequiredLabel'

export type DateRangeFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
  label?: string
  labelClassName?: string
  descriptionClassName?: string
  description?: string
  required?: boolean
  calendarProps?: any
}

export function DateRangeFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  description,
  labelClassName,
  descriptionClassName,
  required,
  calendarProps,
}: DateRangeFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({ field: { value, onChange }, formState }) => {
        const formatted =
          value?.from && value?.to
            ? `${format(value.from, 'dd MMMM yyyy')} - ${format(
                value.to,
                'dd MMMM yyyy'
              )}`
            : value?.from
            ? format(value.from, 'dd MMMM yyyy')
            : 'Pick a date'

        return (
          <FormItem className="w-full">
            {label && (
              <FormLabel className={labelClassName}>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <FormControl>
              <Popover>
                <PopoverTrigger asChild name={name}>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal px-4 py-3 h-auto bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-300 border-0"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formatted}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white">
                  <Calendar
                    mode="range"
                    selected={value}
                    onSelect={onChange}
                    numberOfMonths={2}
                    showOutsideDays
                    {...calendarProps}
                  />
                </PopoverContent>
              </Popover>
            </FormControl>
            <div className="flex items-start justify-between gap-1">
              <FormDescription className={classNames(descriptionClassName)}>
                {description}
              </FormDescription>
            </div>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

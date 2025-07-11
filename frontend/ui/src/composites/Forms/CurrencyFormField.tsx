import React, { ChangeEventHandler, ComponentPropsWithoutRef } from 'react'
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from '../../primitives'
import { classNames } from '../../utility'
import RequiredLabel from './RequiredLabel'

function formatCurrency(currency: string, value: string | null) {
  if (value == null) {
    return ''
  }
  // Remove non-numeric characters except for the decimal point
  const numericValue = value.replace(/[^0-9.]/g, '')
  // Format the numeric value with commas for thousands
  return `${numericValue.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')}`
}

export type CurrencyFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  'type' | 'name' | 'value' | 'onChange' | 'onBlur'
> & {
  name: TName
  currency?: string
  label?: string
  placeholder?: string
  description?: string
  hasValueChangedFeedback?: boolean
  onChangeFieldValue?: ChangeEventHandler<HTMLInputElement>
}

export function CurrencyFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  currency = 'IDR',
  placeholder,
  description,
  required,
  disabled,
  hasValueChangedFeedback,
  onChangeFieldValue,
  className,
  ...props
}: CurrencyFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({
        field: { value: fieldValue, ...field },
        formState,
        fieldState,
      }) => {
        return (
          <FormItem>
            {label && (
              <FormLabel>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <FormControl>
              <Input
                type="text"
                placeholder={placeholder}
                inputMode="decimal"
                disabled={field.disabled || formState.isSubmitting || disabled}
                {...props}
                {...field}
                value={formatCurrency(currency, fieldValue)}
                onChange={(event) => {
                  // Remove currency and commas, leaving only numeric values
                  const rawValue = event.target.value.replace(/[^0-9.]/g, '')
                  field.onChange(rawValue) // Update the field value with the raw numeric value
                  onChangeFieldValue?.(event)
                }}
                className={classNames(
                  hasValueChangedFeedback && fieldState.isDirty && 'bg-warning',
                  className
                )}
              />
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

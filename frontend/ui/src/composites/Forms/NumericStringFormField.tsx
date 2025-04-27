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

export type NumericStringFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  'type' | 'name' | 'value' | 'onChange' | 'onBlur' | 'inputMode'
> & {
  name: TName
  label?: string
  description?: string
  hasValueChangedFeedback?: boolean
  onChangeFieldValue?: ChangeEventHandler<HTMLInputElement>
}

export function NumericStringFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  description,
  required,
  disabled,
  onChangeFieldValue,
  hasValueChangedFeedback,
  className,
  ...props
}: NumericStringFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()
  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({ field: { onChange, ...field }, formState, fieldState }) => {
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
                inputMode="numeric"
                disabled={formState.isSubmitting || disabled}
                {...props}
                onChange={(event) => {
                  onChange(event.target.value.replace(/[^0-9]/g, ''))
                  onChangeFieldValue?.(event)
                }}
                className={classNames(
                  hasValueChangedFeedback && fieldState.isDirty && 'bg-warning',
                  className
                )}
                {...field}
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

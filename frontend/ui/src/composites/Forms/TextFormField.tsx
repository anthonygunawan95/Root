import React, { ChangeEventHandler, ComponentPropsWithoutRef } from 'react'
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../primitives'
import { Input } from '../../primitives'
import { classNames } from '../../utility'
import RequiredLabel from './RequiredLabel'

export type TextFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  'type' | 'name' | 'value' | 'onChange' | 'onBlur'
> & {
  name: TName
  label?: string
  description?: string
  hasValueChangedFeedback?: boolean
  onChangeFieldValue?: ChangeEventHandler<HTMLInputElement>
}

export function TextFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  description,
  required,
  disabled,
  hasValueChangedFeedback,
  onChangeFieldValue,
  className,
  ...props
}: TextFormFieldProps<TFieldValues, TName>) {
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
                disabled={formState.isSubmitting || disabled}
                {...props}
                onChange={(event) => {
                  onChange(event.target.value)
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

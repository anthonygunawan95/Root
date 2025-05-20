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
import { Textarea } from '../../primitives'
import { classNames } from '../../utility'
import RequiredLabel from './RequiredLabel'

export type TextAreaFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = Omit<
  ComponentPropsWithoutRef<typeof Textarea>,
  'name' | 'value' | 'onChange' | 'onBlur'
> & {
  name: TName
  label?: string
  labelClassname?: string
  descriptionClassName?: string
  description?: string
  hasValueChangedFeedback?: boolean
  onChangeFieldValue?: ChangeEventHandler<HTMLTextAreaElement>
}

export function TextAreaFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  description,
  labelClassname,
  descriptionClassName,
  required,
  disabled,
  hasValueChangedFeedback,
  onChangeFieldValue,
  className,
  ...props
}: TextAreaFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({ field: { onChange, ...field }, formState, fieldState }) => {
        return (
          <FormItem>
            {label && (
              <FormLabel className={labelClassname}>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <FormControl>
              <Textarea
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
            {description && (
              <FormDescription className={descriptionClassName}>
                {description}
              </FormDescription>
            )}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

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
  labelClassName?: string
  descriptionClassName?: string
  description?: string
  characterCount?: boolean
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
  labelClassName,
  descriptionClassName,
  required,
  characterCount,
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
              <FormLabel className={labelClassName}>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <FormControl>
              <Input
                type="text"
                variant={fieldState.error ? 'error' : 'default'}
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
            <div className="flex items-start justify-between gap-1">
              <FormDescription className={classNames(descriptionClassName)}>
                {description}
              </FormDescription>
              {characterCount && props.maxLength && (
                <FormDescription className="visible">
                  {field.value.length}/{props.maxLength}
                </FormDescription>
              )}
            </div>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

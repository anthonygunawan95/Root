import React, {
  ChangeEventHandler,
  ComponentPropsWithoutRef,
  KeyboardEvent,
} from 'react'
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

export type NumberFormFieldProps<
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
  disableMinus?: boolean
}

export function NumberFormField<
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
  disableMinus,
  className,
  ...props
}: NumberFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disableMinus && (e.key === '-' || e.key === 'Subtract')) {
      e.preventDefault()
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (disableMinus) {
      const pasteData = e.clipboardData.getData('text')
      if (pasteData.includes('-')) {
        e.preventDefault()
      }
    }
  }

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
                type="number"
                disabled={formState.isSubmitting || disabled}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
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

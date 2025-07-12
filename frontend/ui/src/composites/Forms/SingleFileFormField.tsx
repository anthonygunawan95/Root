'use client'

import React, {
  ChangeEventHandler,
  ComponentPropsWithoutRef,
  useEffect,
  useState,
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
import { File } from 'lucide-react'

export type SingleFileFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  'type' | 'name' | 'value' | 'multiple' | 'onChange' | 'onBlur'
> & {
  name: TName
  label?: string
  description?: string
  hasValueChangedFeedback?: boolean
  onChangeFieldValue?: ChangeEventHandler<HTMLInputElement>
  preview?: boolean
}

export function SingleFileFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  description,
  required,
  readOnly,
  disabled,
  placeholder,
  hasValueChangedFeedback,
  onChangeFieldValue,
  preview = false,
  className,
  ...props
}: SingleFileFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({ field, formState, fieldState }) => {
        useEffect(() => {
          const value = field.value
          if (!preview || !value) return

          if (typeof value === 'string') {
            setPreviewUrl(value)
            //@ts-ignore
          } else if (value instanceof File) {
            const fileType = value.type
            if (fileType.startsWith('image/')) {
              const url = URL.createObjectURL(value)
              setPreviewUrl(url)
              return () => URL.revokeObjectURL(url)
            } else {
              setPreviewUrl(null)
            }
          } else {
            setPreviewUrl(null)
          }
        }, [field.value, preview])

        return (
          <FormItem>
            {label && (
              <FormLabel>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}

            {preview && previewUrl && (
              <div className="mb-2">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="size-24 rounded border object-cover"
                />
              </div>
            )}

            <FormControl>
              <Input
                type="file"
                accept={props.accept}
                disabled={formState.isSubmitting || disabled}
                {...props}
                {...field}
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file && file instanceof File) {
                    field.onChange(file)
                  } else {
                    field.onChange(undefined) // clear the field explicitly
                  }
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

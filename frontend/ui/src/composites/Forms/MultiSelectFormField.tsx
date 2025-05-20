import { XIcon } from 'lucide-react'
import React, { ComponentPropsWithoutRef, PropsWithChildren } from 'react'
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../primitives'
import { classNames } from '../../utility'
import RequiredLabel from './RequiredLabel'

export type MultiSelectItemType<TValue> = { label: string; value: TValue }

type GetItemValueCallback<TValue> = (
  item: MultiSelectItemType<TValue>,
  index: number
) => string

export type MultiSelectFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TValue extends any = string
> = Omit<
  PropsWithChildren<ComponentPropsWithoutRef<typeof Select>>,
  'name' | 'value'
> &
  Pick<ComponentPropsWithoutRef<typeof SelectTrigger>, 'className'> & {
    name: TName
    label?: string
    description?: string
    labelClassName?: string
    descriptionClassName?: string
    placeholder?: string
    items: MultiSelectItemType<TValue>[]
    getItemValue?: GetItemValueCallback<TValue>
    clearable?: boolean
    hasValueChangedFeedback?: boolean
    onChangeFieldValue?: (value: string[]) => void
  }

export function MultiSelectFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TValue extends string = string
>({
  name,
  label,
  description,
  required,
  labelClassName,
  descriptionClassName,
  disabled,
  clearable,
  hasValueChangedFeedback,
  getItemValue,
  onChangeFieldValue,
  placeholder,
  items,
  className,
  ...props
}: MultiSelectFormFieldProps<TFieldValues, TName, TValue>) {
  const ctx = useFormContext<TFieldValues>()
  return (
    <FormField
      name={name}
      control={ctx.control}
      render={(fieldProps) => {
        const {
          field: { onChange, ref: _, ...field },
          formState,
          fieldState,
        } = fieldProps

        return (
          <FormItem>
            {label && (
              <FormLabel className={labelClassName}>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <div className="flex w-full items-center">
              <MultiSelect
                placeholder={placeholder}
                disabled={formState.isSubmitting || disabled}
                {...props}
                onChange={(value) => {
                  onChange(value)
                  onChangeFieldValue?.(value)
                }}
                options={items}
                value={field.value || []}
              />
            </div>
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

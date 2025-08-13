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
  /** allow a decimal point (.) — default false */
  allowDecimal?: boolean
  /** disable entering minus sign — default true */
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
  allowDecimal = false,
  disableMinus = true,
  className,
  ...props
}: NumberFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  const sanitize = (raw: string, current: string) => {
    let v = raw.replace(/[^\d.]/g, '') // keep digits and dots
    if (!allowDecimal) v = v.replace(/\./g, '') // no dots if decimals not allowed
    // keep only first dot
    if (allowDecimal) {
      const firstDot = v.indexOf('.')
      if (firstDot !== -1)
        v = v.slice(0, firstDot + 1) + v.slice(firstDot + 1).replace(/\./g, '')
    }
    // never allow minus
    if (disableMinus) v = v.replace(/-/g, '')
    return v
  }

  const isControlKey = (e: KeyboardEvent<HTMLInputElement>) =>
    e.key === 'Backspace' ||
    e.key === 'Delete' ||
    e.key === 'Tab' ||
    e.key === 'ArrowLeft' ||
    e.key === 'ArrowRight' ||
    e.key === 'Home' ||
    e.key === 'End' ||
    e.ctrlKey ||
    e.metaKey // allow copy/paste/select all shortcuts

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (isControlKey(e)) return

    // block minus and plus always (we sanitize anyway, but this prevents flicker)
    if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
      e.preventDefault()
      return
    }

    // allow digits
    if (e.key >= '0' && e.key <= '9') return

    // allow a single dot for decimals
    if (allowDecimal && e.key === '.') {
      const hasDot = (e.currentTarget.value || '').includes('.')
      if (!hasDot) return
    }

    // block everything else
    e.preventDefault()
  }

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    onChange: (v: any) => void,
    current: string
  ) => {
    const pasted = e.clipboardData.getData('text')
    const cleaned = sanitize(pasted, current)
    if (cleaned !== pasted) e.preventDefault()
    // If we prevented default, we must set the cleaned value
    if (e.defaultPrevented) onChange(cleaned)
  }

  return (
    <FormField
      name={name}
      control={ctx.control}
      render={({ field: { onChange, ...field }, formState, fieldState }) => (
        <FormItem>
          {label && (
            <FormLabel>
              {label}
              {required && <RequiredLabel className="ml-1" />}
            </FormLabel>
          )}
          <FormControl>
            <Input
              type="text" // avoid number type so browsers don't allow 'e' etc.
              inputMode={allowDecimal ? 'decimal' : 'numeric'}
              pattern={allowDecimal ? '[0-9]*\\.?[0-9]*' : '[0-9]*'}
              disabled={formState.isSubmitting || disabled}
              onKeyDown={handleKeyDown}
              onPaste={(e) =>
                handlePaste(e, onChange, String(field.value ?? ''))
              }
              {...props}
              onChange={(event) => {
                const cleaned = sanitize(
                  event.target.value,
                  String(field.value ?? '')
                )
                onChange(cleaned)
                onChangeFieldValue?.({
                  ...event,
                  target: { ...event.target, value: cleaned },
                } as any)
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
      )}
    />
  )
}

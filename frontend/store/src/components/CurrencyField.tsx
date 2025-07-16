import { classNames, Input } from '@setia/ui'
import { ChangeEventHandler } from 'react'

export function formatCurrency(currency: string, value: string | null) {
  if (value == null) {
    return ''
  }
  // Remove non-numeric characters except for the decimal point
  const numericValue = value.replace(/[^0-9.]/g, '')
  // Format the numeric value with commas for thousands
  return `${numericValue.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')}`
}

export type CurrencyFieldProps = {
  currency?: string
  label?: string
  placeholder?: string
  description?: string
  hasValueChangedFeedback?: boolean
  disabled?: boolean
  className?: string
  value: number
  onChange: (value: number) => void
  onChangeFieldValue?: ChangeEventHandler<HTMLInputElement>
}

export default function CurrencyField({
  placeholder,
  currency = 'IDR',
  disabled,
  hasValueChangedFeedback,
  onChangeFieldValue,
  className,
  value,
  onChange,
  ...props
}: CurrencyFieldProps) {
  return (
    <Input
      type="text"
      {...props}
      placeholder={placeholder}
      inputMode="decimal"
      disabled={disabled}
      prefix={currency}
      prefixClassName="!pr-1 !text-base"
      value={formatCurrency(currency, value.toString())}
      onChange={(event) => {
        // Remove all non-numeric characters to get the raw value
        const rawValue = event.target.value.replace(/[^0-9]/g, '')
        const numericValue = rawValue ? parseInt(rawValue) : 0
        onChange(numericValue)
        onChangeFieldValue?.(event)
      }}
      className={classNames(hasValueChangedFeedback && 'bg-warning', className)}
    />
  )
}

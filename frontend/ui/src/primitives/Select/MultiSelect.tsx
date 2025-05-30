import React from 'react'
import { ChevronDown, X } from 'lucide-react'
import { Select, SelectContent, SelectTrigger } from './Select'
import { StyledSelectProps } from './style'
import { classNames } from '../../utility'

interface MultiSelectProps extends StyledSelectProps {
  options: Array<{
    label: string
    value: string
  }>
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  searchEnabled?: boolean
  className?: string
  disabled?: boolean
  optionsDisabled?: string[]
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select options...',
  searchEnabled = false,
  size = 'default',
  width = 'default',
  variant = 'default',
  selectColor = 'default',
  disabled,
  className,
  optionsDisabled,
}) => {
  const [open, setOpen] = React.useState(false)
  const [searchTerm, setSearchTerm] = React.useState('')

  const toggleValue = (optionValue: string) => {
    onChange(
      value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue]
    )
  }

  const removeValue = (valueToRemove: string) => {
    onChange(value.filter((v) => v !== valueToRemove))
  }

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="relative w-full">
      <Select
        open={open}
        disabled={disabled}
        onOpenChange={setOpen}
        size={size}
        width={width}
        variant={variant}
        selectColor={selectColor}
      >
        <SelectTrigger
          className={classNames(
            'w-full justify-between px-4 py-3 h-auto',
            className
          )}
        >
          <p
            className={classNames(
              'overflow-hidden text-ellipsis whitespace-nowrap',
              value.length > 0 ? 'text-black' : 'text-neutral-400'
            )}
          >
            {value.length > 0
              ? value
                  .map((v) => options.find((o) => o.value === v)?.label)
                  .join(', ')
              : placeholder}
          </p>
        </SelectTrigger>
        <SelectContent className="w-full p-0" align="start">
          {searchEnabled && (
            <div className="p-2">
              <input
                className="w-full rounded-md border px-3 py-2 text-sm"
                placeholder="Search options..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
          <div className="max-h-48 overflow-auto">
            {filteredOptions.map((option) => (
              <div
                key={option.value}
                className={classNames(
                  'flex items-center px-4 py-2',
                  optionsDisabled?.includes(option.value)
                    ? 'opacity-50'
                    : 'cursor-pointer hover:bg-gray-100'
                )}
                onClick={() => toggleValue(option.value)}
              >
                <div className="flex items-center">
                  <div
                    className={`mr-2 flex h-4 w-4 items-center justify-center rounded-sm border
                      ${
                        value.includes(option.value)
                          ? 'border-primary bg-primary text-white'
                          : 'border-gray-300'
                      } ${
                      optionsDisabled?.includes(option.value) && 'opacity-50'
                    }`}
                  >
                    {value.includes(option.value) && (
                      <span className="text-xs">✓</span>
                    )}
                  </div>
                  {option.label}
                </div>
              </div>
            ))}
          </div>
        </SelectContent>
      </Select>

      {/* <div className="flex flex-wrap gap-2 mt-2">
        {value.map((selectedValue) => {
          const option = options.find((o) => o.value === selectedValue)
          if (!option) return null
          return (
            <div
              key={selectedValue}
              className="flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-sm"
            >
              {option.label}
              <button
                className="ml-1 rounded-full hover:bg-gray-200"
                onClick={() => removeValue(selectedValue)}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )
        })}
      </div> */}
    </div>
  )
}

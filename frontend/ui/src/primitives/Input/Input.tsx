import * as React from 'react'
import tw, { styled, css } from 'twin.macro'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faSearch,
  faUser,
  faEnvelope,
  IconDefinition,
} from '@fortawesome/free-solid-svg-icons'
import { classNames } from '../../utility'

// input styles
const inputVariants = {
  default: tw`rounded-md border border-neutral-300`,
  error: tw`rounded-md border border-destructive`,
  disabled: tw`rounded-md border border-neutral-300 bg-neutral-300 cursor-not-allowed`,
  text: tw`border-none`,
}

const inputSizes = {
  default: tw`h-auto px-4 py-3 text-sm`,
  sm: tw`h-8 pr-2 py-1 text-xs`,
  lg: tw`h-10 pr-3 py-3`,
  xl: tw`h-[52px] pr-3 text-base`,
}

const inputWidths = {
  default: tw`w-auto`,
  full: tw`w-full`,
}

const inputColors = {
  default: tw`bg-white focus:border-black`,
  grey: tw`bg-neutral-200 focus:border-black`,
  background: tw`bg-background focus:border-black`,
  primary: tw`bg-background border border-primary-border focus:border-primary-focus text-white`,
}

const inputPadding = {
  default: tw`pl-3`,
  sm: tw`pl-2`,
  lg: tw`pl-3`,
  xl: tw`pl-3`,
}

const inputWithIconPadding = {
  default: tw`!pl-9`,
  sm: tw`!pl-8`,
  lg: tw`!pl-11`,
  xl: tw`!pl-11`,
}

interface StyledInputProps {
  variant?: keyof typeof inputVariants
  inputSize?: keyof typeof inputSizes
  width?: keyof typeof inputWidths
  color?: keyof typeof inputColors
  hasIcon?: boolean
  hasPrefix?: boolean
}

// icon styles
const iconMap: { [key: string]: IconDefinition } = {
  search: faSearch,
  user: faUser,
  envelope: faEnvelope,
}

const iconStyles = {
  default: tw`left-3`,
  sm: tw`left-2`,
  lg: tw`left-3`,
  xl: tw`left-3`,
}

const iconColors = {
  default: 'black',
  grey: 'neutral-500',
  background: 'white',
  primary: 'white',
}

const StyledInputWrapper = styled.div`
  ${tw`relative flex items-center w-full`}
`

const prefixSizes = {
  default: tw`text-sm`,
  sm: tw`text-xs`,
  lg: tw`text-base`,
  xl: tw`text-lg`,
}

const StyledPrefix = styled.span<{
  inputSize: keyof typeof inputSizes
  offsetWidth: number
  className?: string
}>`
  ${tw`absolute text-neutral-500 pointer-events-none`}
  ${({ inputSize }) => [iconStyles[inputSize], prefixSizes[inputSize]]}
  ${({ className }) => className}
`

const StyledInput = styled.input<StyledInputProps>(
  ({
    variant = 'default',
    inputSize = 'default',
    width = 'default',
    color = 'default',
    hasIcon,
    hasPrefix,
  }) => [
    tw`text-black focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-neutral-400`,
    variant === 'error'
      ? tw`!border-destructive focus:!border-destructive`
      : tw`focus:border`,
    inputVariants[variant],
    inputSizes[inputSize],
    inputWidths[width],
    inputColors[color],
    hasIcon ? inputWithIconPadding[inputSize] : inputPadding[inputSize],
  ]
)

const IconWrapper = styled.div<{ inputSize: keyof typeof inputSizes }>`
  ${tw`absolute inset-y-0 flex items-center pointer-events-none`}
  ${({ inputSize }) => iconStyles[inputSize]}
`

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: keyof typeof inputVariants
  inputSize?: keyof typeof inputSizes
  width?: keyof typeof inputWidths
  color?: keyof typeof inputColors
  icon?: keyof typeof iconMap
  errorMessage?: string
  prefix?: string
  prefixComponent?: any
  prefixClassName?: string
  prefixIcon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = 'default',
      inputSize = 'default',
      width = 'default',
      color = 'default',
      type,
      icon,
      errorMessage,
      prefix,
      prefixComponent,
      prefixClassName,
      prefixIcon,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = React.useState(false)

    // prefix styling
    const prefixRef = React.useRef<HTMLSpanElement>(null)
    const prefixIconRef = React.useRef<HTMLDivElement>(null)
    const [prefixWidth, setPrefixWidth] = React.useState(0)
    const [prefixIconWidth, setPrefixIconWidth] = React.useState(0)

    React.useEffect(() => {
      if (prefixRef.current && prefix) {
        // Get the actual width of the prefix text
        const width = prefixRef.current.getBoundingClientRect().width
        setPrefixWidth(width)
      }
    }, [prefix])

    React.useEffect(() => {
      if (prefixIconRef.current && prefixIcon) {
        // Get the actual width of the prefix icon
        const width = prefixIconRef.current.getBoundingClientRect().width
        setPrefixIconWidth(width + 8)
      }
    }, [prefixIcon])

    const getIconColor = (
      inputColor: keyof typeof inputColors,
      isFocused: boolean
    ) => {
      if (isFocused) {
        switch (inputColor) {
          case 'default':
            return 'black'
          case 'grey':
            return 'black'
          case 'background':
            return 'black'
          case 'primary':
            return 'white'
          default:
            return inputColor
        }
      }
      return iconColors[inputColor]
    }

    const getTotalPrefixWidth = () => {
      let totalWidth = 0
      if (prefix) totalWidth += prefixWidth
      if (prefixIcon) totalWidth += prefixIconWidth
      return totalWidth
    }

    return (
      <>
        <StyledInputWrapper>
          {prefixComponent}
          {prefixIcon && (
            <div
              ref={prefixIconRef}
              className="absolute left-3 flex items-center"
            >
              {prefixIcon}
            </div>
          )}
          {icon && (
            <IconWrapper inputSize={inputSize}>
              <FontAwesomeIcon
                icon={iconMap[icon]}
                color={getIconColor(color, isFocused)}
              />
            </IconWrapper>
          )}
          {prefix && (
            <StyledPrefix
              ref={prefixRef}
              offsetWidth={prefixWidth}
              inputSize={inputSize}
              className={prefixClassName}
              style={
                prefixIcon ? { left: `${prefixIconWidth + 12}px` } : undefined
              }
            >
              {prefix}
            </StyledPrefix>
          )}
          <StyledInput
            type={type}
            variant={errorMessage ? 'error' : variant}
            inputSize={inputSize}
            width={width}
            className={classNames(
              className,
              prefix && 'pl-[' + prefix.length + 'ch]',
              type === 'file' ? '!h-auto' : ''
            )}
            style={
              prefix || prefixIcon
                ? {
                    paddingLeft: `calc(${getTotalPrefixWidth()}px + ${
                      inputSize === 'lg'
                        ? '0.5rem'
                        : inputSize === 'xl'
                        ? '0.75rem'
                        : '0.75rem'
                    })`,
                  }
                : {}
            }
            ref={ref}
            color={color}
            hasIcon={!!icon}
            hasPrefix={!!prefix}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
        </StyledInputWrapper>
        {errorMessage && (
          <span className="text-red-500 mt-1 text-sm">{errorMessage}</span>
        )}
      </>
    )
  }
)
Input.displayName = 'Input'

export { Input }

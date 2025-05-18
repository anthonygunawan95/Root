import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import tw, { styled } from 'twin.macro'
import { Loading } from '../Loading'
import { cva } from 'class-variance-authority'

const buttonVariants = {
  primary: tw`bg-primary-button text-primary-foreground shadow`,
  dark: tw`bg-gray-700 text-white shadow-sm`,
  destructive: tw`bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90`,
  outline: tw`border border-primary-border bg-background shadow-sm hover:bg-accent hover:text-accent-foreground`,
  secondary: tw`bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary-hover`,
  ghost: tw`bg-white hover:bg-neutral-100 border border-neutral-300`,
  link: tw`text-primary underline-offset-4 hover:underline`,
  text: tw`text-black`,
  circle: tw`rounded-full`,
  border: tw`border-2 border-primary bg-transparent rounded-full`,
  'border-secondary': tw`border-2 border-secondary bg-transparent !rounded-full`,
  default: tw``,
}

const buttonSizes = {
  default: tw`h-9 px-4 py-2`,
  auto: tw`h-auto w-auto p-0`,
  sm: tw`h-8 px-3 text-xs`,
  lg: tw`h-10 px-8`,
  xl: tw`h-[52px] px-8`,
  circle: tw`rounded-full p-2`,
  icon: tw`h-9 w-9`,
}

const buttonWidths = {
  default: tw`w-auto`,
  full: tw`w-full`,
}

const buttonVariantsFn = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: { ...buttonVariants },
      size: { ...buttonSizes },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

interface StyledButtonProps {
  variant?: keyof typeof buttonVariants
  size?: keyof typeof buttonSizes
  width?: keyof typeof buttonWidths
}

const StyledButton = styled.button<StyledButtonProps>(
  ({ variant = 'default', size = 'default', width = 'default', className }) => [
    tw`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:opacity-80`,
    buttonVariants[variant],
    buttonSizes[size],
    buttonWidths[width],
    className,
  ]
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: keyof typeof buttonVariants
  size?: keyof typeof buttonSizes
  width?: keyof typeof buttonWidths
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      width = 'default',
      asChild = false,
      loading = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : StyledButton
    return (
      <Comp
        variant={variant}
        size={size}
        width={width}
        className={className}
        ref={ref}
        {...props}
      >
        {loading ? <Loading /> : props.children}
      </Comp>
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants, buttonVariantsFn }

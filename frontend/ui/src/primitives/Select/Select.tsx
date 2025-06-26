'use client'

import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import tw, { css, styled } from 'twin.macro'
import {
  selectColors,
  selectContentColors,
  selectContentVariants,
  SelectContext,
  selectItemColors,
  selectItemSizes,
  selectLabelSizes,
  selectSizes,
  selectVariants,
  selectWidths,
  StyledSelectProps,
  useSelectContext,
} from './style'
import { MAX_Z_INDEX } from '../../constants/style'
import { classNames } from '../../utility'

// Select wrapper with context
interface SelectProps extends SelectPrimitive.SelectProps, StyledSelectProps {}

const Select: React.FC<SelectProps> = ({
  children,
  size = 'default',
  width = 'default',
  variant = 'default',
  selectColor = 'default',
  ...props
}) => {
  return (
    <SelectContext.Provider value={{ size, width, variant, selectColor }}>
      <SelectPrimitive.Root {...props}>{children}</SelectPrimitive.Root>
    </SelectContext.Provider>
  )
}

const SelectGroup = SelectPrimitive.Group
const SelectValue = SelectPrimitive.Value

// Select Trigger
const StyledSelectTrigger = styled(SelectPrimitive.Trigger)<StyledSelectProps>(
  ({
    variant = 'default',
    size = 'default',
    width = 'default',
    selectColor = 'default',
  }) => [
    tw`flex items-center justify-between rounded-md border ring-offset-background placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 [&[data-state=open]>svg]:rotate-180`,
    selectVariants[variant],
    selectSizes[size],
    selectWidths[width],
    selectColors[selectColor],
  ]
)
const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const { size, width, variant, selectColor } = useSelectContext()
  return (
    <StyledSelectTrigger
      variant={variant}
      size={size}
      width={width}
      selectColor={selectColor}
      ref={ref}
      className={className}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="h-4 w-4 opacity-50 transition-all" />
      </SelectPrimitive.Icon>
    </StyledSelectTrigger>
  )
})
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={classNames(
      'flex cursor-default items-center justify-center py-1',
      className
    )}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={classNames(
      'flex cursor-default items-center justify-center py-1',
      className
    )}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName

// Select content
const StyledSelectContent = styled(SelectPrimitive.Content)<StyledSelectProps>(
  ({ variant = 'default', selectColor = 'default' }) => [
    tw`relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md`,
    // data-[state=open]
    tw`data-state-open:animate-in data-state-open:fade-in-0 data-state-open:zoom-in-95 data-side-bottom:slide-in-from-top-2 data-state-open:zoom-in-95`,
    // data-state-closed
    tw`data-state-closed:animate-out data-state-closed:fade-out-0 data-state-closed:zoom-out-95 `,
    // direction
    tw`data-side-bottom:slide-in-from-top-2 data-side-left:slide-in-from-right-2 data-side-right:slide-in-from-left-2 data-side-top:slide-in-from-bottom-2`,
    selectContentColors[selectColor],
    selectContentVariants[variant],
  ]
)
const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => {
  const { variant, selectColor } = useSelectContext()
  return (
    <SelectPrimitive.Portal>
      <StyledSelectContent
        ref={ref}
        className={classNames(
          position === 'popper' &&
            'data-side-bottom:translate-y-1 data-side-left:-translate-x-1 data-side-right:translate-x-1 data-side-top:-translate-y-1',
          className
        )}
        position={position}
        variant={variant}
        selectColor={selectColor}
        style={{
          zIndex: MAX_Z_INDEX,
        }}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={classNames(
            'p-1',
            position === 'popper' &&
              'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]'
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </StyledSelectContent>
    </SelectPrimitive.Portal>
  )
})
SelectContent.displayName = SelectPrimitive.Content.displayName

// Select label
const StyledSelectLabel = styled(SelectPrimitive.Label)<StyledSelectProps>(
  ({ size = 'default' }) => [
    tw`py-1.5 pl-8 pr-2 font-semibold`,
    selectLabelSizes[size],
  ]
)
const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => {
  const { size } = useSelectContext()

  return (
    <StyledSelectLabel
      ref={ref}
      className={classNames(
        'py-1.5 pl-8 pr-2 text-sm font-semibold',
        className
      )}
      size={size}
      {...props}
    />
  )
})
SelectLabel.displayName = SelectPrimitive.Label.displayName

// Select item
const StyledSelectItem = styled(SelectPrimitive.Item)<StyledSelectProps>(
  ({ selectColor = 'default', size = 'default' }) => [
    tw`relative text-black flex w-full cursor-default hover:cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`,
    selectItemColors[selectColor],
    selectItemSizes[size],
  ]
)
const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => {
  const { selectColor, size } = useSelectContext()
  return (
    <StyledSelectItem
      ref={ref}
      className={className}
      selectColor={selectColor}
      size={size}
      {...props}
    >
      <span
        className={classNames(
          'absolute left-2 flex h-3.5 w-3.5 items-center justify-center',
          selectColor === 'primary' ? 'text-white' : 'text-black'
        )}
      >
        <SelectPrimitive.ItemIndicator>
          <Check className="h-4 w-4" />
        </SelectPrimitive.ItemIndicator>
      </span>

      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </StyledSelectItem>
  )
})
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={classNames('-mx-1 my-1 h-px bg-muted', className)}
    {...props}
  />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}

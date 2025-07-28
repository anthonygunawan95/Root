'use client'

import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { classNames } from '../../utility'

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
    containerClassName?: string
  }
>(({ containerClassName, className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={classNames(
      'relative h-3 w-full overflow-hidden rounded-full bg-gray-400',
      containerClassName
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className={classNames(
        'h-full w-full flex-1 bg-green-700 transition-all rounded-full',
        className
      )}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }

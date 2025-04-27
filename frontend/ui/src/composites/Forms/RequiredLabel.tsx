import React, { ComponentPropsWithoutRef } from 'react'
import { classNames } from '../../utility'

export interface RequiredLabelProps extends ComponentPropsWithoutRef<'span'> {}

export default function RequiredLabel({
  className,
  ...props
}: RequiredLabelProps) {
  return (
    <span className={classNames('text-red-500', className)} {...props}>
      *
    </span>
  )
}

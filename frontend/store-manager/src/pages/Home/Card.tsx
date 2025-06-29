import { classNames } from '@setia/ui'
import { ReactNode } from 'react'

export const Card = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => {
  return (
    <div
      className={classNames(
        'p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-start overflow-hidden w-full',
        className
      )}
    >
      {children}
    </div>
  )
}

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@setia/ui'
import React from 'react'
import { Link } from 'react-router-dom'

type Breadcrumb = {
  name: string
  href?: string
}

type PageHeadingProps = {
  title: string
  breadcrumbs?: Breadcrumb[]
}

export default function PageHeading({ title, breadcrumbs }: PageHeadingProps) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-semibold text-4xl">{title}</h1>
      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbs?.map(({ href, name }, index) => (
            <React.Fragment key={index}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem
                key={index}
                className={`${
                  index === breadcrumbs.length - 1
                    ? 'text-black-700'
                    : 'text-gray-600'
                }`}
              >
                {href ? <Link to={href}>{name}</Link> : name}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}

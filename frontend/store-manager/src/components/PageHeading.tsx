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
  subtitle?: string
  breadcrumbs?: Breadcrumb[]
}

export default function PageHeading({
  title,
  breadcrumbs,
  subtitle,
}: PageHeadingProps) {
  if (breadcrumbs) {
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

  if (subtitle) {
    return (
      <div className="inline-flex flex-col justify-start items-start gap-1.5">
        <div className="justify-start text-zinc-800 text-xl font-semibold leading-9">
          {title}
        </div>
        <div className="self-stretch justify-center text-zinc-800 text-4xl font-semibold leading-10">
          {subtitle}
        </div>
      </div>
    )
  }
}

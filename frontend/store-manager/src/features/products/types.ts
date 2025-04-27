import { Store_Products_Insert_Input } from '@/queries/generated/graphql'

export type FormProductType = Omit<Store_Products_Insert_Input, 'imageURL'> & {
  imageURL?: File | string
} & Partial<FormCalendarProduct> &
  Partial<TypeFormFundraisingProduct> &
  Partial<TypeFormPayPerViewContentProduct> &
  Partial<TypeFormLinkProduct>

type FormFundraisingProduct = {
  title: string
  description: string
  goalAmount: number
  deadline: string
  imageURL?: string
}
type FormPayPerViewContentProduct = {
  file: File | null
}

type TypeFormFundraisingProduct = {
  fundraising: FormFundraisingProduct
}

type TypeFormPayPerViewContentProduct = {
  content: FormPayPerViewContentProduct
}

export type FormCalendarProduct = {
  rrule: string
  duration: string
}

export type FormLinkProduct = {
  url: string
}

type TypeFormLinkProduct = {
  link: FormLinkProduct
}

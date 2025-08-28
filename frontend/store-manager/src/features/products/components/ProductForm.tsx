import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  classNames,
  CurrencyFormField,
  Form,
  FormMessage,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SelectFormField,
  TextAreaFormField,
  TextFormField,
} from '@setia/ui'
import { ProductStatus, ProductType } from '@/queries/generated/graphql'
import CalendarForm from '@/features/products/components/CalendarForm'
import ExclusiveContentForm from '@/features/products/components/ExclusiveContentForm'
import FundraisingForm from '@/features/products/components/FundraisingForm'
import useProductForm from '../hooks/useProductForm'
import { CALENDAR_DURATIONS, PRODUCT_TYPES } from '../constants'
import ProductImageFormField from './ProductImageFormField'
import LinkForm from './LinkForm'
import ProductTypeList from './ProductTypeList'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import PriceForm from './PriceForm'
import ProductTypeField from './ProductTypeField'
import TipsForm from './TipsForm'
import '@/tiptap.css'
import { TiptapSimpleEditorField } from '@/components/RichTextFormField'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}
export default function ProductForm({ form, formType }: Props) {
  const type = form.watch('type')
  const selectedProductType = PRODUCT_TYPES[type as keyof typeof PRODUCT_TYPES]

  console.log('form', form.formState.errors, form.watch('description'))

  return (
    <Form {...form}>
      <form>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <div className="flex flex-col gap-6">
              {/* Type */}
              <div
                className="bg-white border rounded-3xl p-6 space-y-6 overflow-auto"
                style={{ maxHeight: 'calc(100vh - 170px)' }}
              >
                <div className="self-stretch flex flex-col justify-start items-start gap-4">
                  <div className="justify-start text-zinc-800 text-xl font-bold leading-9">
                    Let's set up something great for your fans
                  </div>
                  <div className="self-stretch flex flex-col justify-start items-start">
                    <div className="w-96 h-6 justify-start text-zinc-800 text-base font-semibold leading-relaxed">
                      Start with the basics
                    </div>
                    <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
                      What kind of experience you're creating?
                    </div>
                  </div>

                  <ProductTypeField form={form} formType={formType} />
                </div>
              </div>

              {/* General Info */}
              {type && (
                <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 space-y-4 overflow-hidden">
                  <div className="self-stretch justify-start text-zinc-800 text-xl font-bold  leading-9">
                    General Info
                  </div>
                  <div className="self-stretch flex flex-col justify-start items-start">
                    <div className="w-96 h-6 justify-start text-zinc-800 text-base font-semibold  leading-relaxed">
                      {selectedProductType.generalInfo.title}
                    </div>
                    <div className="self-stretch justify-start text-zinc-800 text-base font-normal  leading-relaxed">
                      {selectedProductType.generalInfo.description}
                    </div>
                  </div>

                  <TextFormField
                    name="name"
                    label={selectedProductType.generalInfo.productNameLabel}
                    width="full"
                    placeholder={
                      selectedProductType.generalInfo.productNamePlaceholder
                    }
                    disabled={
                      type === ProductType.Fundraising &&
                      form.getValues('status') === ProductStatus.Active
                    }
                    required
                  />

                  <TextFormField
                    name="shortDescription"
                    label={
                      selectedProductType.generalInfo.shortDescriptionLabel
                    }
                    characterCount
                    maxLength={140}
                    width="full"
                    placeholder={
                      selectedProductType.generalInfo
                        .shortDescriptionPlaceholder
                    }
                    required
                  />

                  {(type === ProductType.Content ||
                    type === ProductType.Fundraising ||
                    type === ProductType.Qa) && (
                    // <RichTextFormField
                    //   name="description"
                    //   label={selectedProductType.generalInfo.descriptionLabel}
                    //   placeholder={
                    //     selectedProductType.generalInfo.descriptionPlaceholder
                    //   }
                    //   required={
                    //     type === ProductType.Content ||
                    //     type === ProductType.Fundraising
                    //   }
                    //   editorClassName="prose prose-sm focus:outline-none focus:ring-0 text-sm"
                    // />

                    <TiptapSimpleEditorField
                      name="description"
                      form={form}
                      label={selectedProductType.generalInfo.descriptionLabel}
                      placeholder={
                        selectedProductType.generalInfo.descriptionPlaceholder
                      }
                      required={
                        type === ProductType.Content ||
                        type === ProductType.Fundraising
                      }
                    />
                  )}

                  {type === ProductType.Calendar && (
                    <SelectFormField
                      name="duration"
                      width="full"
                      label={'How long is each session?'}
                      placeholder="Select duration"
                      items={CALENDAR_DURATIONS}
                      required
                    />
                  )}
                </div>
              )}

              {type === ProductType.Calendar && (
                <CalendarForm form={form} formType={formType} />
              )}
              {(type === ProductType.Content ||
                type === ProductType.Qa ||
                type === ProductType.Calendar) && (
                <PriceForm form={form} type={type} />
              )}
              {type === ProductType.Link && <LinkForm />}
              {type === ProductType.Fundraising && (
                <FundraisingForm form={form} formType={formType} />
              )}
              {type === ProductType.Tips && <TipsForm />}
              {/* CTA */}
              {type && (
                <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 space-y-4 overflow-hidden">
                  <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
                    Call-to-Action Button
                  </div>
                  <div className="self-stretch flex flex-col justify-start items-start">
                    <div className="justify-start text-zinc-800 text-base font-semibold leading-relaxed">
                      {selectedProductType.cta.title}
                    </div>
                    <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
                      {selectedProductType.cta.description}
                    </div>
                  </div>

                  <TextFormField
                    name="ctaText"
                    width="full"
                    label={selectedProductType.cta.ctaTextLabel}
                    placeholder={selectedProductType.cta.ctaTextPlaceholder}
                    required
                  />
                </div>
              )}
            </div>
          </div>

          <div className="col-span-4">
            <div className="flex flex-col gap-6">
              <div className="p-6 w-full bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-center items-start gap-6 overflow-hidden">
                <div className="self-stretch flex flex-col justify-start items-start gap-3">
                  <div className="self-stretch justify-start text-zinc-800 text-xl font-bold  leading-9">
                    Product
                  </div>
                  <ProductImageFormField form={form} />
                </div>
              </div>

              {type === ProductType.Content && (
                <ExclusiveContentForm form={form} />
              )}
            </div>
          </div>
        </div>
      </form>
    </Form>
  )
}

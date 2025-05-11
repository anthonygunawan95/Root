import {
  Button,
  classNames,
  CurrencyFormField,
  Form,
  Input,
  SelectFormField,
  TextAreaFormField,
  TextFormField,
} from '@setia/ui'
import { ProductType } from '@/queries/generated/graphql'
import CalendarForm from '@/features/products/components/CalendarForm'
import ExclusiveContentForm from '@/features/products/components/ExclusiveContentForm'
import FundraisingForm from '@/features/products/components/FundraisingForm'
import useProductForm from '../hooks/useProductForm'
import { useRef } from 'react'
import { Controller } from 'react-hook-form'
import { X } from 'lucide-react'
import { PRODUCT_TYPES } from '../constants'
import ProductImageFormField from './ProductImageFormField'
import LinkForm from './LinkForm'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}
export default function ProductForm({ form, formType }: Props) {
  const type = form.watch('type')

  return (
    <Form {...form}>
      <form>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <div
              className="bg-white border rounded-3xl p-6 space-y-6 overflow-auto"
              style={{ height: 'calc(100vh - 170px)' }}
            >
              <div className="space-y-4">
                <h2 className="text-xl font-bold">General Information</h2>

                <SelectFormField
                  name="type"
                  label="Category Type"
                  placeholder="Select Type"
                  disabled={formType === 'update'}
                  width="full"
                  required
                  items={Object.keys(PRODUCT_TYPES).map((key) => ({
                    value: key,
                    label: PRODUCT_TYPES[key as keyof typeof PRODUCT_TYPES],
                  }))}
                />

                {type && (
                  <>
                    <TextFormField
                      name="name"
                      label="Product Name"
                      width="full"
                      placeholder="Enter product name"
                      required
                    />

                    <TextFormField
                      name="shortDescription"
                      label="Short Description"
                      width="full"
                      placeholder="Enter short description (max 140 characters)"
                      required
                    />

                    <TextAreaFormField
                      name="description"
                      label="Description"
                      placeholder="Enter description"
                      required
                    />
                  </>
                )}
              </div>

              {type && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold">Pricing</h2>

                  <div className="grid grid-cols-2 gap-3 w-full">
                    <CurrencyFormField
                      name="price"
                      label="Price"
                      width="full"
                      required
                    />

                    <TextFormField
                      name="ctaText"
                      width="full"
                      label="Call-To-Action Button"
                      required
                    />
                  </div>
                </div>
              )}

              {type === ProductType.Calendar && (
                <CalendarForm form={form} formType={formType} />
              )}
              {type === ProductType.Fundraising && <FundraisingForm />}
              {type === ProductType.Link && <LinkForm form={form} />}
            </div>
          </div>

          <div className="col-span-4">
            <div className="p-6 w-full bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-center items-start gap-6 overflow-hidden">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch justify-start text-zinc-800 text-xl font-bold  leading-9">
                  Product
                </div>
                <ProductImageFormField form={form} />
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

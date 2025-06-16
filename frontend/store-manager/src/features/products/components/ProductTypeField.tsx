import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@setia/ui'
import ProductTypeList from './ProductTypeList'
import { useState } from 'react'
import { ProductType } from '@/queries/generated/graphql'
import { PRODUCT_TYPES } from '../constants'
import { ChevronDown, Lock } from 'lucide-react'
import useProductForm from '../hooks/useProductForm'
import { useStoreState } from '@/state/useStoreState'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}

export default function ProductTypeField({ form, formType }: Props) {
  const [open, setOpen] = useState(false)

  const { existState } = useStoreState()

  const handleTypeChange = (productType: ProductType) => {
    form.setValue('type', productType)
    setOpen(false)
  }

  return (
    <FormField
      control={form.control}
      name="type"
      render={({ field }) => (
        <FormItem className="w-full">
          <FormControl>
            {field.value ? (
              <Popover
                open={open}
                onOpenChange={formType === 'update' ? undefined : setOpen}
              >
                <PopoverTrigger className="w-full">
                  <div className="self-stretch px-5 py-2.5 bg-gray-100 rounded-xl inline-flex justify-between items-center w-full">
                    <div className="inline-flex flex-col justify-center items-start gap-0.5">
                      <div className="justify-start text-zinc-800 text-sm font-semibold leading-normal">
                        {
                          PRODUCT_TYPES[
                            field.value as keyof typeof PRODUCT_TYPES
                          ].label
                        }
                      </div>
                      <div className="justify-start text-gray-500 text-xs font-normal leading-tight">
                        {
                          PRODUCT_TYPES[
                            field.value as keyof typeof PRODUCT_TYPES
                          ].description
                        }
                      </div>
                    </div>
                    {formType === 'update' ? (
                      <Lock className="w-5 h-5 text-zinc-800" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-800" />
                    )}
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  sideOffset={5}
                  className="p-1 w-[var(--radix-popover-trigger-width)] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto bg-white"
                >
                  <ProductTypeList
                    type={field.value}
                    handleTypeChange={handleTypeChange}
                    existState={existState}
                  />
                </PopoverContent>
              </Popover>
            ) : (
              <ProductTypeList
                type={field.value}
                handleTypeChange={handleTypeChange}
                existState={existState}
              />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

import { useEffect, useState } from 'react'
import { Checkbox, CurrencyFormField, NumberFormField, TextFormField } from '@setia/ui'
import { PRODUCT_TYPES } from '../constants'
import useProductForm from '../hooks/useProductForm'
import { calculateDiscountedPrice } from '../functions'

type Props = {
  type: keyof typeof PRODUCT_TYPES
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}

export default function PriceForm({ type, form, formType }: Props) {
  const price = form.watch('price')
  const discount = form.watch('discount')
  const stock = form.watch('stock')
  const [isFree, setIsFree] = useState(false)
  const [isUnlimited, setIsUnlimited] = useState(stock === '∞')

  useEffect(() => {
    if (formType === 'update' && /^[0-9]+$/.test(price)) {
      const isPriceFree = Number(price) === 0
      setIsFree(isPriceFree)
      form.setValue('isFree', isPriceFree)
    }
  }, [formType])

  const handleSetAsFreeChange = (checked: boolean) => {
    form.setValue('isFree', checked)

    if (checked) {
      form.setValue('price', '0')
      form.setValue('discount', 0)
      setIsFree(true)
    } else {
      setIsFree(false)
    }
  }

  const handleSetAsUnlimitedChange = (checked: boolean) => {
    if (checked) {
      form.setValue('stock', '∞')
      setIsUnlimited(true)
    } else {
      setIsUnlimited(false)
    }
  }

  const discountedPrice = calculateDiscountedPrice(Number(price), Number(discount))
  const discountedPriceError = form.formState.errors?.discountPrice?.message?.toString() ?? ''

  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 space-y-4 overflow-hidden">
      <div className="text-zinc-800 text-xl font-bold leading-9">
        Let's talk price
      </div>

      <div className="flex flex-col items-start gap-1">
        <div className="text-base font-semibold text-zinc-800">
          {PRODUCT_TYPES[type].price.title}
        </div>
        <div className="text-base font-normal text-zinc-800">
          {PRODUCT_TYPES[type].price.description}
        </div>
      </div>

      <div className="flex items-center gap-4 relative">
        <CurrencyFormField
          name="price"
          label="Price (IDR)"
          currency=""
          placeholder="0"
          required
          disabled={isFree}
        />

        <div className="flex items-center gap-2 absolute top-[45px] left-[250px]">
          <Checkbox
            checked={isFree}
            onCheckedChange={(checked) =>
              handleSetAsFreeChange(Boolean(checked))
            }
          />
          <span className="text-sm text-zinc-800">Set as Free</span>
        </div>
      </div>

      <NumberFormField
        name="discount"
        label="Discount (%)"
        placeholder="0"
        disabled={isFree}
        disableMinus
      />

      {discountedPrice !== null && (
        <div className="flex flex-col items-start gap-1">
          <div className="text-sm font-semibold text-gray-500">
            Discounted Display <span className="font-normal">(IDR)</span>
          </div>
          <div className="text-sm font-semibold text-zinc-800">
            {discountedPrice.toLocaleString('id-ID')}
          </div>
          {!!discountedPriceError && (
            <p className="text-sm font-medium text-destructive">{discountedPriceError}</p>
          )}
        </div>
      )}

      <div className="flex items-center gap-4 relative">
        <NumberFormField
          name="stock"
          label="Stock"
          placeholder="0"
          disabled={isUnlimited}
          disableMinus
        />

        <div className="flex items-center gap-2 absolute top-[45px] left-[250px]">
          <Checkbox
            checked={isUnlimited}
            onCheckedChange={(checked) =>
              handleSetAsUnlimitedChange(Boolean(checked))
            }
          />
          <span className="text-sm text-zinc-800">Unlimited</span>
        </div>
      </div>
    </div>
  )
}

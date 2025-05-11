import { CurrencyFormField, NumberFormField } from '@setia/ui'
import { PRODUCT_TYPES } from '../constants'

type Props = {
  type: keyof typeof PRODUCT_TYPES
}

export default function PriceForm({ type }: Props) {
  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 space-y-4 overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
        Let's talk price
      </div>
      <div className="self-stretch flex flex-col justify-start items-start">
        <div className="w-96 h-6 justify-start text-zinc-800 text-base font-semibold leading-relaxed">
          {PRODUCT_TYPES[type].price.title}
        </div>
        <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
          {PRODUCT_TYPES[type].price.description}
        </div>
      </div>

      <CurrencyFormField
        name="price"
        label="Price (IDR)"
        currency=""
        width="full"
        placeholder="0"
        required
      />

      <NumberFormField
        name="discount"
        label="Discount (%)"
        width="full"
        placeholder="0"
      />
    </div>
  )
}

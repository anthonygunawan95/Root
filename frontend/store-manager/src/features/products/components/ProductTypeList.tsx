import { ProductType } from '@/queries/generated/graphql'
import { PRODUCT_TYPES } from '../constants'
import { classNames } from '@setia/ui'

type Props = {
  type: string
  handleTypeChange: (productType: ProductType) => void
  existState?: Partial<Record<ProductType, boolean>>
}

export default function ProductTypeList({
  type,
  handleTypeChange,
  existState = {},
}: Props) {
  console.log('existState: ', existState)
  return (
    <div className="self-stretch flex flex-col justify-center items-start gap-2">
      {Object.keys(PRODUCT_TYPES).map((productType) => {
        const pt = productType as ProductType
        const isDisabled = existState[pt]

        return (
          <div
            key={productType}
            className={classNames(
              'self-stretch px-5 py-2.5 rounded-xl inline-flex justify-between items-center cursor-pointer',
              isDisabled
                ? 'bg-gray-200 opacity-40 cursor-not-allowed'
                : 'bg-gray-100 hover:opacity-80'
            )}
            onClick={() => !isDisabled && handleTypeChange(pt)}
          >
            <div className="inline-flex flex-col justify-center items-start gap-0.5">
              <div className="justify-start text-zinc-800 text-sm font-semibold leading-normal">
                {PRODUCT_TYPES[productType as keyof typeof PRODUCT_TYPES].label}
              </div>
              <div className="justify-start text-gray-500 text-xs font-normal leading-tight">
                {
                  PRODUCT_TYPES[productType as keyof typeof PRODUCT_TYPES]
                    .description
                }
              </div>
            </div>
            {type === productType ? (
              <div className="w-5 h-5 relative bg-green-100 rounded-[10px] outline outline-2 outline-offset-[-2px] outline-green-700 overflow-hidden">
                <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-green-700 rounded-full" />
              </div>
            ) : (
              <div className="w-5 h-5 relative rounded-[10px] border-2 border-gray-500" />
            )}
          </div>
        )
      })}
    </div>
  )
}

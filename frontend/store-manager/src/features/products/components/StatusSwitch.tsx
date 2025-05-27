import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { Switch } from '@setia/ui'
import { PRODUCT_STATUS } from '../constants'
import { Row } from '@tanstack/react-table'
import { useUpdateStatus } from '../hooks/useUpdateProductStatus'

type Props = {
  productData: Row<Store_Products>['original']
}

export default function StatusSwitch({ productData }: Props) {
  const { status, togglePublish } = useUpdateStatus(productData)

  if (status === ProductStatus.Draft) {
    return (
      <div className="mix-blend-multiply inline-flex justify-start items-start">
        <div className="px-2.5 py-0.5 bg-sky-50 rounded-2xl flex justify-center items-center">
          <div className="text-center justify-start text-blue-700 text-sm font-medium leading-tight">
            Draft
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <Switch
        checked={status === ProductStatus.Active}
        className="data-[state=checked]:bg-green-700"
        onCheckedChange={togglePublish}
      />
      <span className="text-gray-500">{PRODUCT_STATUS[status]}</span>
    </div>
  )
}

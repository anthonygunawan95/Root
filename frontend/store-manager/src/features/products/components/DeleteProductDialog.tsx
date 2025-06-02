import { useSoftDeleteProduct } from '../hooks/useSoftDeleteProduct'
import DeleteConfirmationDialog from '@/components/DeleteConfirmationDialog'
import { useNavigate } from 'react-router-dom'
import { ProductType, Store_Products } from '@/queries/generated/graphql'
import { useSoftDeleteFundraising } from '@/features/fundraisings/hooks/useSoftDeleteFundraising'

type Props = {
  triggerComponent: React.ReactNode
  product: Store_Products
}

export default function DeleteProductDialog({
  triggerComponent,
  product,
}: Props) {
  const { softDeleteProduct, loading: deleteProductLoading } =
    useSoftDeleteProduct()
  const { softDeleteFundraising, loading: deleteFundraisingLoading } =
    useSoftDeleteFundraising()
  const navigate = useNavigate()

  const onDeleteProduct = async (productID: string) => {
    try {
      await softDeleteProduct(productID)

      if (product.type === ProductType.Fundraising) {
        await softDeleteFundraising(product.campaign?.ID || '')
      }

      navigate('/store')
    } catch (error) {
      console.error('error deleting product: ', error)
    }
  }

  return (
    <DeleteConfirmationDialog
      triggerComponent={triggerComponent}
      title="Delete Product"
      description={`Are you sure want to delete this product? This action cannot be undone.`}
      loading={deleteProductLoading || deleteFundraisingLoading}
      onSubmit={() => onDeleteProduct(product.ID)}
    />
  )
}

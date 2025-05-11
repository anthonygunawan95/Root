import { useApolloClient } from '@apollo/client'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  toast,
} from '@setia/ui'
import { useSoftDeleteProduct } from '../hooks/useSoftDeleteProduct'
import DeleteConfirmationDialog from '@/components/DeleteConfirmationDialog'
import { useNavigate } from 'react-router-dom'

type Props = {
  triggerComponent: React.ReactNode
  productID: string
}

export default function DeleteProductDialog({
  triggerComponent,
  productID,
}: Props) {
  const { softDeleteProduct, loading: deleteProductLoading } =
    useSoftDeleteProduct()
  const navigate = useNavigate()

  const onDeleteProduct = async (productID: string) => {
    try {
      await softDeleteProduct(productID)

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
      loading={deleteProductLoading}
      onSubmit={() => onDeleteProduct(productID)}
    />
  )
}

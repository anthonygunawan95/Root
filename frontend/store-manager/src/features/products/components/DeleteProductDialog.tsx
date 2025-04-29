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

  const onDeleteProduct = async (productID: string) => {
    try {
      await softDeleteProduct(productID)
    } catch (error) {
      console.error('error deleting product: ', error)
    }
  }
  return (
    <AlertDialog>
      <AlertDialogTrigger>{triggerComponent}</AlertDialogTrigger>
      <AlertDialogContent className="text-black">
        <AlertDialogTitle className="text-black">
          Delete Product
        </AlertDialogTitle>
        <AlertDialogDescription className="text-black">
          Are you sure you want to delete this product? This action can't be
          undone.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={deleteProductLoading}
            className="bg-neutral-400"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={deleteProductLoading}
            className="bg-red-600 text-white"
            onClick={() => onDeleteProduct(productID)}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

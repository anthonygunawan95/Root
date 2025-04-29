import {
  ProductStatus,
  useUpdateProductStatusMutation,
} from '@/queries/generated/graphql'
import { useApolloClient } from '@apollo/client'
import { toast } from '@setia/ui'

export const useSoftDeleteProduct = () => {
  const [updateProductStatus, { loading }] = useUpdateProductStatusMutation()
  const client = useApolloClient()

  const softDeleteProduct = async (productID: string) => {
    try {
      await updateProductStatus({
        variables: {
          id: productID,
          status: ProductStatus.Deleted,
        },
      })

      toast({
        title: 'Product deleted',
        description: 'Your product has been deleted successfully',
      })
      await client.refetchQueries({ include: ['storeDetails'] })
    } catch (error) {
      console.error('Failed to delete product:', error)
      toast({
        title: 'Error deleting product',
        description: 'Please try again',
      })
      throw error
    }
  }

  return { softDeleteProduct, loading }
}

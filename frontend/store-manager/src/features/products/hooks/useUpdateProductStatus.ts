import {
  ProductStatus,
  Store_Products,
  useUpdateProductStatusMutation,
} from '@/queries/generated/graphql'
import { useApolloClient } from '@apollo/client'
import { toast } from '@setia/ui'
import { Row } from '@tanstack/react-table'

export const useUpdateStatus = (
  productData: Row<Store_Products>['original']
) => {
  const [updateProductStatus, { loading }] = useUpdateProductStatusMutation()
  const client = useApolloClient()
  const status = productData.status as ProductStatus

  const togglePublish = async () => {
    try {
      const newStatus =
        status === ProductStatus.Active
          ? ProductStatus.Inactive
          : ProductStatus.Active

      await updateProductStatus({
        variables: {
          id: productData.ID,
          status: newStatus,
        },
      })

      toast({
        title: 'Product status updated',
        description: 'Your product has been updated successfully',
      })
      await client.refetchQueries({ include: ['storeDetails'] })
    } catch (error) {
      console.error('Failed to update product status:', error)
      toast({
        title: 'Error updating product status',
        description: 'Please try again',
      })
    }
  }

  return { status, togglePublish, loading }
}

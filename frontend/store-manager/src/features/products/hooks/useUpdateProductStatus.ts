import {
  ProductStatus,
  Store_Products,
  useUpdateProductStatusMutation,
} from '@/queries/generated/graphql'
import { useStoreState } from '@/state/useStoreState'
import { useApolloClient } from '@apollo/client'
import { toast } from '@setia/ui'
import { Row } from '@tanstack/react-table'
import { PRODUCT_TYPES } from '../constants'

export const useUpdateStatus = (
  productData: Row<Store_Products>['original']
) => {
  const [updateProductStatus, { loading }] = useUpdateProductStatusMutation()
  const client = useApolloClient()
  const status = productData.status as ProductStatus
  const { existState } = useStoreState()

  const togglePublish = async () => {
    try {
      const newStatus =
        status === ProductStatus.Active
          ? ProductStatus.Inactive
          : ProductStatus.Active

      if (newStatus === ProductStatus.Active) {
        const alreadyExists =
          existState[productData.type as keyof typeof existState]
        if (alreadyExists) {
          toast({
            title: 'Error updating product status',
            description: `${
              PRODUCT_TYPES[productData.type as keyof typeof PRODUCT_TYPES]
                .label
            } already exists and is active`,
          })
          return
        }
      }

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

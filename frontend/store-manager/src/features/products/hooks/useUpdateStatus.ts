import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { useApolloClient } from '@apollo/client'
import { useUpdateProduct } from './useUpdateProduct'
import { toast } from '@setia/ui'
import { Row } from '@tanstack/react-table'

export const useUpdateStatus = (
  productData: Row<Store_Products>['original']
) => {
  const { updateProduct } = useUpdateProduct()
  const client = useApolloClient()
  const status: ProductStatus = productData.status

  const togglePublish = async () => {
    const newStatus =
      status === ProductStatus.Active
        ? ProductStatus.Inactive
        : ProductStatus.Active

    try {
      await updateProduct({
        id: productData.ID,
        name: productData.name,
        shortDescription: productData.shortDescription || '',
        description: productData.description || '',
        price: productData.price,
        ctaText: productData.ctaText || '',
        ctaEnabled: productData.ctaEnabled,
        imageURL: productData.imageURL || undefined,
        status: newStatus,
      })
      toast({
        title: 'Product status updated',
        description: 'Your product has been updated successfully',
      })
      client.refetchQueries({ include: ['storeDetails'] })
    } catch (error) {
      console.error('Failed to update product status:', error)
      toast({
        title: 'Error updating product status',
        description: 'Please try again',
      })
    }
  }

  return {
    status,
    togglePublish,
  }
}

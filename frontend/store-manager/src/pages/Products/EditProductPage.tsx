import { toast } from '@setia/ui'
import PageHeading from '@/components/PageHeading'

import ProductForm from '@/features/products/components/ProductForm'
import useProductForm from '@/features/products/hooks/useProductForm'
import { useNavigate, useParams } from 'react-router-dom'
import { useProductDetail } from '@/features/products/hooks/useProductDetail'
import { useApolloClient } from '@apollo/client'
import { Store_Products } from '@/queries/generated/graphql'
import ProductFormActions from '@/features/products/components/ProductFormActions'
import { PRODUCT_TYPES } from '@/features/products/constants'

export default function EditProductPage() {
  const navigate = useNavigate()
  const client = useApolloClient()
  const { productId } = useParams<{ productId: string }>()

  const { product } = useProductDetail(productId || '')

  const { form, handleSaveAndPublish, handleSaveAsDraft } = useProductForm({
    formType: 'update',
    productData: product as Store_Products,
    onSuccess: () => {
      navigate('/store')
      toast({
        title: 'Product updated successfully',
        description: 'Your product has been updated successfully',
      })
      client.refetchQueries({ include: ['getProduct', 'storeDetails'] })
    },
    onError: (error) => {
      toast({
        title: 'Error updating product',
        description: 'Please try again',
      })
    },
  })

  return (
    <div
      className="bg-black-50 rounded-3xl h-full p-6 overflow-auto scroll-smooth"
      id="product-form-scroll"
    >
      <div className="text-black flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <PageHeading
            title={`Edit ${
              PRODUCT_TYPES[product?.type as keyof typeof PRODUCT_TYPES]?.label
            }`}
            breadcrumbs={[
              { name: 'Product Listing', href: '/store' },
              { name: 'Edit Product' },
            ]}
          />
          <ProductFormActions
            handleSaveAndPublish={handleSaveAndPublish}
            handleSaveAsDraft={handleSaveAsDraft}
            form={form}
            product={product as Store_Products}
          />
        </div>

        <ProductForm form={form} formType="update" />
      </div>
    </div>
  )
}

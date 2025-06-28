import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { PRODUCT_TYPES, productFormSchema, ProductFormType } from '../constants'
import {
  FundraisingStatus,
  ProductStatus,
  ProductType,
  Store_Products,
} from '@/queries/generated/graphql'
import { useCalendarAvailability } from '@/features/products/hooks/useCalendarAvailability'
import { useFundraisingCampaigns } from '@/features/products/hooks/useFundraisingCampaigns'
import { generateRRule, parseRRulePattern } from '../functions'
import { useUpdateCalendarAvailability } from '@/features/products/hooks/useUpdateCalendarAvailability'
import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import { z } from 'zod'
import { useCreateProduct } from './useCreateProduct'
import { useUpdateProduct } from './useUpdateProduct'
import { useDeleteProduct } from './useDeleteProduct'
import { useProductLink } from './useProductLink'
import { useStoreState } from '@/state/useStoreState'

export type UseProductFormProps = {
  formType: 'create' | 'update'
  productData?: Store_Products
  onSuccess?: () => void
  onError?: (error: any) => void
}

export default function useProductForm({
  formType,
  productData,
  onSuccess,
  onError,
}: UseProductFormProps) {
  const storeID = localStorage.getItem('storeID')!

  const form = useForm<ProductFormType>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: '',
      storeID,
      ctaEnabled: true,
      shortDescription: '',
      price: undefined,
      ctaText: '',
      type: undefined,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  })

  useEffect(() => {
    if (productData) {
      form.setValue('name', productData.name)
      form.setValue('shortDescription', productData.shortDescription || '')
      form.setValue('description', productData.description || '')
      form.setValue('price', productData.price?.toString())
      form.setValue('discount', productData.discount?.toString())
      form.setValue('status', productData.status)
      form.setValue('ctaText', productData.ctaText || '')
      form.setValue('type', productData.type)
      form.setValue('imageURL', productData.imageURL || '')
      form.setValue('ID', productData.ID)

      if (productData.type === ProductType.Calendar) {
        const { availability } = productData

        form.setValue('dateRange', {
          from: availability?.startDate
            ? new Date(availability.startDate)
            : undefined,
          to: availability?.endDate
            ? new Date(availability.endDate)
            : undefined,
        })
        form.setValue('duration', availability?.slotDuration?.toString())
        form.setValue('availability', availability?.availabilityJson)
        form.setValue('timezone', availability?.timezone || '')
      }

      if (productData.type === ProductType.Fundraising) {
        form.setValue('amount', productData.campaign?.amount.toString())
        form.setValue('deadline', productData.campaign?.deadline)
        form.setValue('campaignId', productData.campaign?.ID)
      }

      if (productData.type === ProductType.Content) {
        form.setValue('file', productData.pay_per_view_contents[0].fileURL)
      }

      if (productData.type === ProductType.Link) {
        form.setValue('url', productData.detail?.url)
      }
    }
  }, [productData])

  const [loading, setLoading] = useState(false)

  const { createProduct } = useCreateProduct()
  const { updateProduct } = useUpdateProduct()
  const { deleteProduct } = useDeleteProduct()
  const { uploadImage, uploadPayPerViewContentFile } = useUploadImage()
  const { createCalendarAvailability } = useCalendarAvailability()
  const { updateCalendarAvailability } = useUpdateCalendarAvailability()
  const { createFundraisingCampaign, updateFundraisingCampaign } =
    useFundraisingCampaigns()
  const { createProductLink, updateProductLink } = useProductLink()
  const { existState } = useStoreState()

  const handleSaveAndPublish = async (data: ProductFormType) => {
    return await handleStructuredSubmit(data, ProductStatus.Active)
  }

  const handleSaveAsDraft = async (data: ProductFormType) => {
    return await handleStructuredSubmit(data, ProductStatus.Draft)
  }

  const handleStructuredSubmit = async (
    data: ProductFormType,
    status: ProductStatus
  ) => {
    setLoading(true)
    try {
      let response

      const finalData = {
        name: data.name,
        storeID,
        shortDescription: data.shortDescription,
        description: data.description,
        price: parseInt(data.price),
        discount: parseInt(data.discount),
        type: data.type as ProductType,
        status: status as ProductStatus,
        imageURL: data.imageURL instanceof File ? undefined : data.imageURL,
        ctaText: data.ctaText,
        ctaEnabled: true,
        index: 0,
      }

      if (status === ProductStatus.Active && formType === 'create') {
        const alreadyExists = existState[data.type as keyof typeof existState]
        if (alreadyExists) {
          throw new Error(
            `${
              PRODUCT_TYPES[data.type as keyof typeof PRODUCT_TYPES].label
            } already exists and is active`
          )
        }
      }

      if (formType === 'create') {
        response = await createProduct(finalData)
      } else {
        response = await updateProduct({ ...finalData, id: data.ID as string })
      }

      if (!response) {
        throw new Error(
          formType === 'create'
            ? 'Failed to create product'
            : 'Failed to update product'
        )
      }

      if (data.imageURL && data.imageURL instanceof File) {
        const result = await uploadImage(data.imageURL, response.id)
        data.imageURL = result
      }

      if (data.type === ProductType.Calendar) {
        const method =
          formType === 'create'
            ? createCalendarAvailability
            : updateCalendarAvailability
        await method({
          productID: response.id,
          startDate: data.dateRange.from,
          endDate: data.dateRange.to,
          availabilityJson: data.availability,
          slotDuration: parseInt(data.duration || '', 10),
          timezone:
            data.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        })
      }

      if (data.type === ProductType.Fundraising) {
        const fundraisingData = {
          title: data.name,
          description: data.description || '',
          imageURL: data.imageURL,
          goalAmount: parseInt(data.amount),
          deadline: data.deadline,
          status:
            status === ProductStatus.Active
              ? FundraisingStatus.Live
              : FundraisingStatus.Draft,
        }

        if (formType === 'create') {
          await createFundraisingCampaign({
            productID: response.id,
            ...fundraisingData,
          })
        } else {
          await updateFundraisingCampaign({
            id: data.campaignId || '',
            ...fundraisingData,
          })
        }
      }

      if (data.type === ProductType.Content && data.file instanceof File) {
        await uploadPayPerViewContentFile({
          productID: response.id,
          file: data.file,
        })
      }

      if (data.type === ProductType.Link) {
        if (formType === 'create') {
          await createProductLink(response.id, data.url || '')
        } else {
          await updateProductLink(response.id, data.url || '')
        }
      }

      onSuccess?.()
      return true
    } catch (err) {
      onError?.(err)
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (productID: string) => {
    setLoading(true)
    try {
      await deleteProduct(productID)
      onSuccess?.()
    } catch (err) {
      onError?.(err)
    } finally {
      setLoading(false)
    }
  }

  return {
    form,
    loading,
    handleSaveAndPublish: form.handleSubmit(handleSaveAndPublish),
    handleSaveAsDraft: form.handleSubmit(handleSaveAsDraft),
    handleDelete,
  } as const
}

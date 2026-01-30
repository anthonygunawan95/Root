import { FieldErrors, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { PRODUCT_TYPES, productFormSchema, ProductFormType } from '../constants'
import {
  FundraisingStatus,
  ProductStatus,
  ProductType,
  Store_Products,
  useUpdateProductStatusMutation,
} from '@/queries/generated/graphql'
import { useFundraisingCampaigns } from '@/features/products/hooks/useFundraisingCampaigns'

import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import { z } from 'zod'
import { useCreateProduct } from './useCreateProduct'
import { useUpdateProduct } from './useUpdateProduct'
import { useDeleteProduct } from './useDeleteProduct'
import { useProductLink } from './useProductLink'
import { useStoreState } from '@/state/useStoreState'
import { useCalendarAvailability } from './useCalendarAvailability'
import { toast } from '@setia/ui'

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
      stock: '∞',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      imageURLs: [],
      isFree: false,
    },
  })

  useEffect(() => {
    if (productData) {
      form.setValue('name', productData.name)
      form.setValue('shortDescription', productData.shortDescription || '')
      form.setValue('description', productData.description)
      form.setValue('price', productData.price?.toString())
      form.setValue('discount', productData.discount?.toString())
      form.setValue('status', productData.status)
      form.setValue('ctaText', productData.ctaText || '')
      form.setValue('type', productData.type)
      form.setValue('imageURLs', productData.imageURLs || [])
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
        form.setValue(
          'stock',
          productData.pay_per_view_contents[0].stock?.toString() || '∞'
        )
      }

      if (productData.type === ProductType.Link) {
        form.setValue('url', productData.detail?.url)
      }
    }
  }, [productData])

  const [loading, setLoading] = useState(false)

  const { createProduct } = useCreateProduct()
  const { updateProduct } = useUpdateProduct()
  const [updateProductStatus] = useUpdateProductStatusMutation()
  const { deleteProduct } = useDeleteProduct()
  const { uploadImages, uploadPayPerViewContentFile } = useUploadImage()
  const { createCalendarProduct, updateCalendarProduct } =
    useCalendarAvailability()
  const { createFundraisingProduct, updateFundraisingProduct } =
    useFundraisingCampaigns()
  const { createLinkProduct, updateLinkProduct } = useProductLink()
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

      // keep what the user asked for, but maybe override during creation
      const desiredStatus = status

      const finalData = {
        name: data.name,
        storeID: data.storeID,
        shortDescription: data.shortDescription,
        description: data.description,
        price: parseInt(data.price),
        discount: parseInt(data.discount),
        type: data.type as ProductType,
        status: status as ProductStatus,
        ctaText: data.ctaText,
        ctaEnabled: true,
        index: 0,
      }

      const { type, index, storeID, ...updateProductInput } = finalData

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

      // --- If creating a Content product and publishing, force a 2-step commit ---
      let needsStatusPatchToActive = false
      if (
        data.type === ProductType.Content &&
        formType === 'create' &&
        desiredStatus === ProductStatus.Active
      ) {
        finalData.status = ProductStatus.Draft
        needsStatusPatchToActive = true
      }

      console.log('finalData', finalData)

      // Create/Update product (no images or file yet)
      if (data.type === ProductType.Calendar) {
        const availabilityData = {
          startDate: data.dateRange.from,
          endDate: data.dateRange.to,
          availabilityJson: data.availability,
          slotDuration: parseInt(data.duration || '', 10),
          timezone:
            data.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        }
        response =
          formType === 'create'
            ? await createCalendarProduct({
                productInput: finalData,
                calendarInput: availabilityData,
              })
            : await updateCalendarProduct({
                productInput: { ...updateProductInput, ID: data.ID as string },
                calendarInput: {
                  productID: data.ID as string,
                  ...availabilityData,
                },
              })
      } else if (data.type === ProductType.Fundraising) {
        let parsedDeadline = data.deadline || null
        if (
          formType === 'create' &&
          data.deadline &&
          !data.deadline.endsWith('Z')
        ) {
          parsedDeadline = data.deadline + 'Z'
        }
        const fundraisingData = {
          title: data.name,
          goalAmount: parseInt(data.amount),
          deadline: parsedDeadline,
          status:
            desiredStatus === ProductStatus.Active
              ? FundraisingStatus.Live
              : FundraisingStatus.Draft,
        }
        response =
          formType === 'create'
            ? await createFundraisingProduct({
                productInput: finalData,
                fundraisingInput: fundraisingData,
              })
            : await updateFundraisingProduct({
                productInput: { ...updateProductInput, ID: data.ID as string },
                fundraisingInput: {
                  id: data.campaignId || '',
                  ...fundraisingData,
                },
              })
      } else if (data.type === ProductType.Link) {
        const linkData = { link: data.url as string }
        response =
          formType === 'create'
            ? await createLinkProduct({
                productInput: finalData,
                linkInput: linkData,
              })
            : await updateLinkProduct({
                productInput: { ...updateProductInput, ID: data.ID as string },
                linkInput: { productID: data.ID as string, ...linkData },
              })
      } else {
        response =
          formType === 'create'
            ? await createProduct(finalData)
            : await updateProduct({ ...finalData, id: data.ID as string })
      }

      if (!response) {
        throw new Error(
          formType === 'create'
            ? 'Failed to create product'
            : 'Failed to update product'
        )
      }

      const productID = response.id

      // ---------- CONTENT FIRST: upload the pay-per-view file ----------
      if (data.type === ProductType.Content) {
        try {
          // Only try to upload if a new/actual file value exists
          // (If you're storing existing URL string in .file on edit, guard here)

          await uploadPayPerViewContentFile({
            productID,
            file: data.file || '', // ensure this is a File/blob or properly handled by the hook
            stock: data.stock === '∞' ? null : parseInt(data.stock || '', 10),
          })
        } catch (e) {
          // COMPENSATION:
          console.log('error', e, desiredStatus)

          if (formType === 'create') {
            // For Save & Publish we hard-delete to avoid a broken product
            // For Save as Draft, it's your call — here we keep draft and let user retry.
            if (desiredStatus === ProductStatus.Active) {
              try {
                await deleteProduct(productID)
              } catch {}
              throw new Error(
                'Upload failed. The product was removed to avoid a broken state.'
              )
            } else {
              // Draft path: keep the draft, let user retry upload later
              toast({
                title: 'File upload failed',
                description:
                  'Your product is saved as a draft without a file. Please retry uploading.',
              })
              // We still return false (so caller can treat as failure)
              return false
            }
          } else {
            // UPDATE path: keep existing product as-is; do not change status
            throw new Error(
              'Uploading the new file failed. Your existing content remains unchanged.'
            )
          }
        }
      }

      // ---------- Images (run after Content upload so compensation is cheaper) ----------
      if (Array.isArray(data.imageURLs)) {
        const finalUrls = await uploadImages(data.imageURLs, productID)
        if (finalUrls?.length) form.setValue('imageURLs', finalUrls as any)
      }

      // ---------- If we created Content as Draft but user wanted Active, patch now ----------
      if (needsStatusPatchToActive) {
        await updateProductStatus({
          variables: {
            id: productID,
            status: ProductStatus.Active,
          },
        })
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

  const onErrorCallback = (errors: FieldErrors<ProductFormType>) => {
    // 1) Find first error path
    const findFirstErrorField = (
      errorObj: FieldErrors,
      path: string[] = []
    ): string | null => {
      for (const key in errorObj) {
        if (errorObj[key]) {
          if ('message' in (errorObj[key] as any))
            return [...path, key].join('.')
          const nested = findFirstErrorField(errorObj[key] as FieldErrors, [
            ...path,
            key,
          ])
          if (nested) return nested
        }
      }
      return null
    }

    const firstErrorPath = findFirstErrorField(errors)

    toast({
      title: 'Error creating product',
      description:
        firstErrorPath && (errors as any)[firstErrorPath]?.message
          ? (errors as any)[firstErrorPath]?.message
          : 'Please try again',
    })
    if (!firstErrorPath) return

    // 2) Get the field
    const el = document.querySelector<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >(`[name="${firstErrorPath}"]`)
    if (!el) return

    // 3) Find the scroll container (prefer your marked one, else nearest scrollable parent)
    const prefer = el.closest<HTMLElement>('#product-form-scroll') || undefined
    const getScrollableAncestor = (start: Element): HTMLElement => {
      if (prefer) return prefer
      let p: Element | null = start.parentElement
      while (p && p !== document.body) {
        const s = getComputedStyle(p as HTMLElement)
        const canScroll =
          (s.overflowY === 'auto' ||
            s.overflowY === 'scroll' ||
            s.overflowY === 'overlay') &&
          (p as HTMLElement).scrollHeight > (p as HTMLElement).clientHeight
        if (canScroll) return p as HTMLElement
        p = p.parentElement
      }
      // fallback: document scrolling element
      return (document.scrollingElement ||
        document.documentElement) as HTMLElement
    }

    const container = getScrollableAncestor(el)

    // 4) Scroll the container so the field is centered in it
    const cRect = container.getBoundingClientRect()
    const tRect = el.getBoundingClientRect()
    const delta = tRect.top - cRect.top - (cRect.height / 2 - tRect.height / 2)

    container.scrollBy({ top: delta, behavior: 'smooth' })

    // 5) Focus without causing window scroll
    el.focus({ preventScroll: true } as any)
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
    handleSaveAndPublish: form.handleSubmit(
      handleSaveAndPublish,
      onErrorCallback
    ),
    handleSaveAsDraft: form.handleSubmit(handleSaveAsDraft, onErrorCallback),
    handleDelete,
  } as const
}

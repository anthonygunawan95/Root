import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { z } from 'zod'
import { profileFormSchema } from '../constants'
import {
  FeeTaker,
  ProductType,
  useIsStoreSlugAvailableLazyQuery,
  useUpdateStoreProfileMutation,
} from '@/queries/generated/graphql'
import { getPrefix } from '../functions'
import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import { useApolloClient } from '@apollo/client'
import { useStore } from '@/features/store/hooks'

export type UseProfileFormProps = {
  onSuccess?: () => void
  onError?: (error: any) => void
}

type Inputs = z.infer<typeof profileFormSchema>

export default function useProfileForm({
  onSuccess,
  onError,
}: UseProfileFormProps) {
  const form = useForm<Inputs>({
    resolver: zodResolver(profileFormSchema),
  })

  const [loading, setLoading] = useState(false)

  const [_updateStoreProfile] = useUpdateStoreProfileMutation()

  const [isStoreSlugAvailable] = useIsStoreSlugAvailableLazyQuery()

  const { uploadProfilePicture } = useUploadImage()

  const client = useApolloClient()

  console.log('form: ', form.getValues())

  const handleSubmit = async (data: Inputs) => {
    try {
      let response
      console.log('data: ', data)

      setLoading(true)

      const { data: isAvailable } = await isStoreSlugAvailable({
        variables: {
          slug: data.slug,
          storeID: localStorage.getItem('storeID'),
        },
      })

      if (!isAvailable?.isStoreSlugAvailable) {
        form.setError('slug', {
          message: 'This domain is already connected to another store',
        })
        return
      }

      // update profile
      if (data.avatarURL && data.avatarURL instanceof File) {
        const imageURL = await uploadProfilePicture(data.avatarURL)
        if (!imageURL) {
          form.setError('avatarURL', {
            message: 'Failed to upload profile picture',
          })
          return
        }
      }

      response = await _updateStoreProfile({
        variables: {
          input: {
            storeID: localStorage.getItem('storeID') || '',
            storeName: data.storeName,
            slug: data.slug,
            thankyouMessage: data.thankyouMessage,
            categories: data.categories.includes('others')
              ? [data.others as string]
              : data.categories,
            socials: data.socials.map((social) => ({
              id: social.ID || '',
              username: social.username || '',
              platform: social.platform,
              isActive: social.isActive || false,
              url: getPrefix(social.platform) + social.username,
            })),
            serviceFees: data.serviceFees.map((fee) => ({
              ID: fee.ID,
              productType: fee.productType as ProductType,
              feeTaker: fee.feeTaker as FeeTaker,
            })),
          },
        },
      })

      if (!response) {
        throw new Error('Failed to update store profile')
      }

      client.refetchQueries({ include: ['storeDetails'] })

      onSuccess?.()
      return true
    } catch (err) {
      onError?.(err)
      return false
    } finally {
      setLoading(false)
    }
  }
  return {
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    loading,
  } as const
}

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
import { getPrefix, removePrefix } from '../functions'
import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import { useStoreState } from '@/state/useStoreState'
import { withTimestamp } from '@/utils/function'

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

  const { setAvatar, setStoreName } = useStoreState()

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
        data.avatarURL = imageURL
      }

      // update social links
      const newSocials = []
      for (const social of data.socials) {
        const username = removePrefix(social.platform, social.url || '')
        newSocials.push({
          id: social.ID || '',
          username: username || '',
          platform: social.platform,
          isActive: social.isActive || false,
          url: social.url || '',
        })
      }

      // update whatsapp
      const newWhatsapp = {
        id: data.whatsapp.id || '',
        number: data.whatsapp.number || '',
        isActive: data.whatsapp.isActive || false,
      }

      // update email
      const newEmail = {
        id: data.email.id || '',
        email: data.email.email || '',
        isActive: data.email.isActive || false,
      }

      // update discord
      const newDiscord = {
        id: data.discord.id || '',
        url: data.discord.url || '',
        isActive: data.discord.isActive || false,
      }

      // const newSocials = data.socials.map((social) => ({
      //   id: social.ID || '',
      //   username:
      //     (social.url ? removePrefix(social.platform, social.url) : '') || '',
      //   platform: social.platform,
      //   isActive: social.isActive || false,
      //   url: social.url || '',
      // }))
      console.log('newSocials', newSocials)
      response = await _updateStoreProfile({
        variables: {
          input: {
            storeID: localStorage.getItem('storeID') || '',
            storeName: data.storeName,
            slug: data.slug,
            thankyouMessage: data.thankyouMessage,
            description: data.description,
            tagline: data.tagline,
            categories: data.categories.includes('others')
              ? [data.others as string]
              : data.categories,
            socials: newSocials,
            whatsapp: newWhatsapp,
            email: newEmail,
            discord: newDiscord,
            serviceFees: data.serviceFees.map((fee) => ({
              ID: fee.ID,
              productType: fee.productType as ProductType,
              feeTaker: fee.feeTaker as FeeTaker,
            })),
            avatarURL: data.avatarURL,
          },
        },
      })

      if (!response) {
        throw new Error('Failed to update store profile')
      }

      setStoreName(data.storeName)
      setAvatar(data.avatarURL ? withTimestamp(data.avatarURL) : '')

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

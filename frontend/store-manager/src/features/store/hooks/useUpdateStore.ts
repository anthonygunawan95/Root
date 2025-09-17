import {
  SocialLinkInputs,
  useUpdateStoreMutation,
} from '@/queries/generated/graphql'

export const useUpdateStore = () => {
  const [_updateStore, { data, loading, error }] = useUpdateStoreMutation()

  const updateStore = async ({
    storeID,
    description,
    imageUrl,
    isActive,
    name,
    slug,
    socials,
    whatsapp,
    email,
    discord,
  }: {
    storeID: string
    description?: string
    imageUrl?: string
    isActive?: boolean
    name: string
    slug: string
    socials?: SocialLinkInputs
    whatsapp?: { id: string; number: string; isActive: boolean }
    email?: { id: string; email: string; isActive: boolean }
    discord?: { id: string; url: string; isActive: boolean }
  }) => {
    try {
      const response = await _updateStore({
        variables: {
          storeId: storeID,
          description: description,
          imageUrl: imageUrl,
          isActive: isActive,
          name: name,
          slug: slug,
          socials: socials,
          whatsapp: whatsapp,
          email: email,
          discord: discord,
        },
      })

      return response.data?.updateStore
    } catch (e) {
      console.error('update store error: ', e)
      return false
    }
  }

  return {
    updateStore,
    updateStoreData: data,
    updateStoreLoading: loading,
    updateStoreError: error,
  }
}

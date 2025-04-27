import {
  useCreateLinkMutation,
  useUpdateLinkMutation,
} from '@/queries/generated/graphql'

export const useProductLink = () => {
  const [createLink, { loading, error }] = useCreateLinkMutation()
  const [updateLink, { loading: updateLinkLoading, error: updateLinkError }] =
    useUpdateLinkMutation()

  const createProductLink = async (productID: string, link: string) => {
    try {
      const response = await createLink({
        variables: { input: { productID, link } },
      })
      return response.data?.createLink || false
    } catch (error) {
      console.error(error)
      return false
    }
  }

  const updateProductLink = async (productID: string, link: string) => {
    try {
      const response = await updateLink({
        variables: { input: { productID, link } },
      })
      return response.data?.updateLink || false
    } catch (error) {
      console.error(error)
      return false
    }
  }

  return {
    createProductLink,
    createProductLinkLoading: loading,
    createProductLinkError: error,
    updateProductLink,
    updateProductLinkLoading: updateLinkLoading,
    updateProductLinkError: updateLinkError,
  }
}

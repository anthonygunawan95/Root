import { useUploadPayPerViewContentMutation } from '@/queries/generated/graphql'
import { gql, useMutation } from '@apollo/client'

export const useUploadPayPerViewContent = () => {
  const [uploadContent, { loading, error }] =
    useUploadPayPerViewContentMutation()

  const upload = async ({
    productID,
    file,
  }: {
    productID: string
    file: File
  }) => {
    try {
      const { data } = await uploadContent({
        variables: {
          contentInput: {
            productID,
            file,
          },
        },
        context: {
          hasUpload: true,
        },
      })
      return data?.uploadPayPerViewContent
    } catch (err) {
      console.error('Upload error:', err)
    }
  }

  return { upload, loading, error }
}

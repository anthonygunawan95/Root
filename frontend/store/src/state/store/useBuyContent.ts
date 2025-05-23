import { useBuyContentMutation } from '@/queries/generated/graphql'
import { storeUserEmail } from '@/utils/userEmail'
import { useToast } from '@setia/ui'
export const useBuyContent = () => {
  const [_buyContent, { data, loading, error }] = useBuyContentMutation()

  // toast
  const { toast } = useToast()

  const buyContent = async ({
    productID,
    email,
  }: {
    productID: string
    email: string
  }) => {
    console.log('buyContent: ', productID)
    try {
      const resp = await _buyContent({
        variables: {
          productId: productID,
          email: email,
        },
      })
      const success = resp.data?.buyContent
      if (success) {
        toast({
          title: 'Success',
          description: 'You will get access to the content shortly via email.',
        })

        // if success, store user email for future use
        storeUserEmail(email)
        return true
      }
    } catch (e: any) {
      console.log('error: ', e)
      toast({
        title: 'Error',
        description: 'Failed to purchase content. Please try again.',
      })
    }
    return false
  }

  return {
    buyContent: buyContent,
    buyContentData: data,
    buyContentLoading: loading,
    buyContentError: error,
  }
}

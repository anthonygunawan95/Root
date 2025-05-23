import { useBuyQnAMutation, BuyQnAInput } from '@/queries/generated/graphql'
import { useStoreState } from './useStoreState'
import { useToast } from '@setia/ui'
import { storeUserEmail } from '@/utils/userEmail'

export const useBuyQnA = () => {
  const [_buyQnA, { data, loading, error }] = useBuyQnAMutation()

  // toast
  const { toast } = useToast()

  const buyQnA = async ({
    email,
    productID,
    question,
  }: {
    email: string
    productID: string
    question: string
  }) => {
    try {
      const resp = await _buyQnA({
        variables: {
          input: {
            userEmail: email,
            productID: productID,
            questionText: question,
          },
        },
      })
      const success = resp.data?.buyQnA
      if (success) {
        toast({
          title: 'Success',
          description: 'You successfully sent your question.',
        })

        // if success, store user email for future use
        storeUserEmail(email)
        return true
      }

      return false
    } catch (error) {
      console.error(error)
      toast({
        title: 'Error',
        description: 'Failed to send your question. Please try again.',
      })
      return false
    }
  }

  return {
    buyQnA,
    data,
    loading,
    error,
  }
}

import {
  CreateTipInput,
  useCreateTipMutation,
} from '@/queries/generated/graphql'
import { storeUserEmail } from '@/utils/userEmail'
import { useToast } from '@setia/ui'

export const useTips = () => {
  const [createTip, { loading }] = useCreateTipMutation()
  const { toast } = useToast()

  const handleCreateTip = async (input: CreateTipInput) => {
    try {
      const { data } = await createTip({ variables: { input } })
      try {
        toast({
          title: 'Tip',
          description: 'Successfully sent your tip!',
        })

        // if success, store user email for future use
        storeUserEmail(input.userEmail)
        return true
      } catch (error) {
        console.error(error)
        return false
      }
    } catch (error) {
      console.error(error)
      return false
    }
  }

  return { createTip: handleCreateTip, loading }
}

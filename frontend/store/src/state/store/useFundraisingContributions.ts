import {
  CreateFundraisingContributionInput,
  useCreateFundraisingContributionMutation,
} from '@/queries/generated/graphql'
import { storeUserEmail } from '@/utils/userEmail'
import { useToast } from '@setia/ui'

export const useFundraisingContributions = () => {
  const [createFundraisingContribution, { data, loading, error }] =
    useCreateFundraisingContributionMutation()
  const { toast } = useToast()

  const createContribution = async (
    input: CreateFundraisingContributionInput
  ) => {
    try {
      const { data } = await createFundraisingContribution({
        variables: { input },
      })
      toast({
        title: 'Fundraising',
        description: 'Successfully sent your fund!',
      })

      // if success, store user email for future use
      storeUserEmail(input.userEmail)
      return true
    } catch (error) {
      toast({
        title: 'Fundraising',
        description: 'Failed to send your fund!',
      })
      return false
    }
  }
  return { createContribution, data, loading, error }
}

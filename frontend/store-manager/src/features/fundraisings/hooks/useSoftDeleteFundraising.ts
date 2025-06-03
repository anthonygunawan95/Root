import {
  FundraisingStatus,
  useUpdateFundraisingCampaignStatusMutation,
} from '@/queries/generated/graphql'
import { useApolloClient } from '@apollo/client'
import { toast } from '@setia/ui'

export const useSoftDeleteFundraising = () => {
  const [updateFundraisingStatus, { loading }] =
    useUpdateFundraisingCampaignStatusMutation()
  const client = useApolloClient()

  const softDeleteFundraising = async (fundraisingID: string) => {
    try {
      await updateFundraisingStatus({
        variables: {
          campaignID: fundraisingID,
          status: FundraisingStatus.Deleted,
        },
      })
      await client.refetchQueries({ include: ['storeDetails'] })
    } catch (error) {
      console.error('Failed to delete fundraising:', error)
      toast({
        title: 'Error deleting fundraising',
        description: 'Please try again',
      })
      throw error
    }
  }

  return { softDeleteFundraising, loading }
}

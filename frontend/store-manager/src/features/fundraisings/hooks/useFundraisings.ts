import { useGetFundraisingsQuery } from '@/queries/generated/graphql'
import { useAuthState } from '@/state'

export const useFundraisings = () => {
  const { isAuthenticated, userID } = useAuthState()

  const shouldFetch = isAuthenticated && userID !== null

  const { data, loading, error } = useGetFundraisingsQuery({
    variables: {
      creatorID: {
        _eq: userID,
      },
    },
    skip: !shouldFetch,
    fetchPolicy: 'network-only',
  })

  return {
    fundraisingLoading: !shouldFetch || loading,
    fundraisingError: error,
    fundraisings: data?.fundraising_campaigns || [],
  }
}

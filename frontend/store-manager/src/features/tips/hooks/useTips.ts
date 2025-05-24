import { useGetTipsQuery } from '@/queries/generated/graphql'
import { useAuthState } from '@/state'

export const useTips = () => {
  const { isAuthenticated, userID } = useAuthState()

  const shouldFetch = isAuthenticated && userID !== null

  const { data, loading, error } = useGetTipsQuery({
    variables: {
      creatorID: {
        _eq: userID,
      },
    },
    skip: !shouldFetch,
    fetchPolicy: 'network-only',
  })

  return {
    tipsLoading: !shouldFetch || loading,
    tipsError: error,
    tips: data?.tips_tips || [],
    tipsAggregate: data?.tips_tips_aggregate || null,
  }
}

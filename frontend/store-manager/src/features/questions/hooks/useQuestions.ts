import { useGetQuestionsQuery } from '@/queries/generated/graphql'
import { useAuthState } from '@/state'

export const useQuestions = () => {
  const { isAuthenticated, userID } = useAuthState()

  const shouldFetch = isAuthenticated && userID !== null

  const { data, loading, error, refetch } = useGetQuestionsQuery({
    skip: !shouldFetch,
    fetchPolicy: 'network-only',
  })

  return {
    questions: data?.creatorQuestions || [],
    questionsLoading: !shouldFetch || loading,
    questionsError: error,
    refetchQuestion: refetch,
  }
}

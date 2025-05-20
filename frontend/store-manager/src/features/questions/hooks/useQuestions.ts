import {
  QuestionStatus,
  useGetQuestionsQuery,
} from '@/queries/generated/graphql'
import { useAuthState } from '@/state'
import { use } from 'motion/dist/react-client'
import { useEffect } from 'react'
import { useQuestionState } from '../state/useQuestionState'

export const useQuestions = () => {
  const { isAuthenticated, userID } = useAuthState()
  const { setHighlightedQuestionCount } = useQuestionState()

  const shouldFetch = isAuthenticated && userID !== null

  const { data, loading, error, refetch } = useGetQuestionsQuery({
    skip: !shouldFetch,
    fetchPolicy: 'network-only',
  })

  useEffect(() => {
    if (data) {
      setHighlightedQuestionCount(
        data.creatorQuestions.filter((question) => question.isPublic).length
      )
    }
  }, [data])

  return {
    questions: data?.creatorQuestions || [],
    questionsLoading: !shouldFetch || loading,
    questionsError: error,
    refetchQuestion: refetch,
  }
}

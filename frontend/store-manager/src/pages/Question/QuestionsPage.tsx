import { useQuestions } from '@/features/questions/hooks/useQuestions'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import QuestionList from '@/features/questions/components/QuestionList'
import { Question } from '@/queries/generated/graphql'

export const QuestionsPage = () => {
  const { questions, questionsLoading, questionsError } = useQuestions()

  if (questionsLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-white">
        <LoadingSpinner className="h-10 w-10" />
      </div>
    )
  }

  if (questionsError) {
    return <div className="text-red-500">Error: {questionsError.message}</div>
  }

  return (
    <div className="h-full w-full">
      <QuestionList questions={questions} />
    </div>
  )
}

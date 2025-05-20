import {
  useUpdateQuestionPublicityMutation,
  Question,
} from '@/queries/generated/graphql'
import { Button, toast } from '@setia/ui'
import { Pin } from 'lucide-react'
import { useApolloClient } from '@apollo/client'
import { useQuestionState } from '../state/useQuestionState'
import { MAX_HIGHLIGHTED_QUESTIONS } from '../constants'

export default function HighlightButton({ question }: { question: Question }) {
  const [updatePublicity, { loading }] = useUpdateQuestionPublicityMutation()
  const { highlightedQuestionCount } = useQuestionState()
  const client = useApolloClient()

  const handleClick = async () => {
    try {
      const newValue = !question.isPublic

      // Check if adding another highlight would exceed the limit
      if (highlightedQuestionCount >= MAX_HIGHLIGHTED_QUESTIONS) {
        toast({
          title: 'Maximum highlights reached',
          description:
            'You can only highlight up to 5 questions at a time. Please remove some highlights first.',
        })
        return
      }

      await updatePublicity({
        variables: {
          questionID: question.id,
          isPublic: newValue,
        },
      })

      toast({
        title: `Question ${newValue ? 'highlighted' : 'unhighlighted'}`,
        description: `The question has been ${
          newValue ? 'highlighted' : 'removed from highlights'
        }.`,
      })

      client.refetchQueries({ include: ['GetQuestions'] })
    } catch (err) {
      console.error(err)
      toast({
        title: 'Failed to update question',
        description: 'Please try again later.',
        variant: 'destructive',
      })
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={loading}
      variant="ghost"
      className="border-0 text-primary font-bold"
    >
      <Pin
        className={`h-4 w-4 mr-2 ${question.isPublic ? 'fill-primary' : ''}`}
      />
      HIGHLIGHT
    </Button>
  )
}

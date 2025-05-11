import { Question, QuestionStatus } from '@/queries/generated/graphql'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  toast,
} from '@setia/ui'
import { AlertCircle } from 'lucide-react'
import { useQuestionState } from '../state/useQuestionState'
import { useApolloClient } from '@apollo/client'
import useRejectQuestionForm from '../hooks/useRejectQuestionForm'
import RejectQuestionForm from './RejectQuestionForm'
import DeleteConfirmationDialog from '@/components/DeleteConfirmationDialog'

type Props = {
  triggerComponent: React.ReactNode
  questionData: Question
}
export default function RejectQuestionDialog({
  triggerComponent,
  questionData,
}: Props) {
  const { setSelectedStatus } = useQuestionState()
  const client = useApolloClient()

  const { form, handleSubmit } = useRejectQuestionForm({
    questionData,
    onSuccess: () => {
      toast({
        title: 'Successfully reject question',
        description:
          'Question has been successfully rejected and moved to the rejected status',
      })
      setSelectedStatus(QuestionStatus.Rejected)
      client.refetchQueries({ include: ['GetQuestions'] })
    },
    onError: (error) => {
      toast({
        title: 'Error rejecting question',
        description: error.message,
      })
    },
  })

  return (
    <DeleteConfirmationDialog
      triggerComponent={triggerComponent}
      formComponent={<RejectQuestionForm form={form} />}
      title="Reject question"
      description={`Do you want to reject the question from ${questionData.userEmail}? Root will refund the supporter's Q&A payment`}
      loading={form.formState.isSubmitting}
      onSubmit={handleSubmit}
      submitText="Reject"
    />
  )
}

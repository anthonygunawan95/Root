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
    <AlertDialog>
      <AlertDialogTrigger>{triggerComponent}</AlertDialogTrigger>
      <AlertDialogContent
        className="text-black w-[400px]"
        aria-describedby="description"
      >
        <div className="self-stretch flex flex-col justify-start items-center gap-5">
          <div className="w-12 h-12 relative bg-red-100 rounded-2xl">
            <div
              data-name="warning"
              className="w-6 h-6 left-[12px] top-[12px] absolute overflow-hidden"
            >
              <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-center gap-2">
            <AlertDialogTitle className="self-stretch text-center justify-start text-zinc-800 text-xl font-bold leading-9">
              Reject question
            </AlertDialogTitle>
            <div className="self-stretch text-center justify-start text-gray-500 text-base font-normal leading-relaxed">
              Do you want to reject the question from {questionData.userEmail}?
              Root will refund the supporter's Q&A payment
            </div>
            <RejectQuestionForm form={form} />
          </div>
        </div>
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <AlertDialogCancel
            disabled={form.formState.isSubmitting}
            className="flex-1 px-5 py-2.5 bg-gray-200 rounded-[39px] flex justify-center items-center gap-1"
          >
            <div className="text-center justify-start text-zinc-800 text-sm font-semibold leading-normal">
              Cancel
            </div>
          </AlertDialogCancel>
          <AlertDialogAction className="flex-1 px-5 py-2.5 bg-red-500 rounded-[39px] flex justify-center items-center gap-1">
            <Button
              width="full"
              loading={form.formState.isSubmitting}
              onClick={handleSubmit}
            >
              <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
                Reject
              </div>
            </Button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

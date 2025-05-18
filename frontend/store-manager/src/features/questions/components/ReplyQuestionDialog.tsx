import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Button,
  Form,
  toast,
  DialogClose,
} from '@setia/ui'
import AnswerForm from './AnswerForm'
import useAnswerForm from '../hooks/useAnswerForm'
import { Question, QuestionStatus } from '@/queries/generated/graphql'
import { useQuestionState } from '../state/useQuestionState'
import { useApolloClient } from '@apollo/client'
import { Reply } from 'lucide-react'
import { format } from 'date-fns'
import { useMemo } from 'react'

type Props = {
  triggerComponent: React.ReactNode
  questionData: Question
  readOnly?: boolean
}
export default function ReplyQuestionDialog({
  triggerComponent,
  questionData,
  readOnly,
}: Props) {
  const { setSelectedStatus } = useQuestionState()
  const client = useApolloClient()

  const { form, handleSubmit } = useAnswerForm({
    questionData,
    onSuccess: () => {
      toast({
        title: 'Successfully answered question',
        description:
          'Question has been successfully answered and moved to the answered status',
      })
      setSelectedStatus(QuestionStatus.Answered)
      client.refetchQueries({ include: ['GetQuestions'] })
    },
    onError: (error) => {
      toast({
        title: 'Error creating answer',
        description: error.message,
      })
    },
  })

  const expiryDate = useMemo(
    () =>
      new Date(
        new Date(questionData.createdAt).getTime() + 48 * 60 * 60 * 1000
      ),
    [questionData]
  ) // 48 hours after creation

  return (
    <Dialog>
      <DialogTrigger asChild>{triggerComponent}</DialogTrigger>
      <DialogContent
        className="text-black max-w-2xl"
        aria-describedby="description"
      >
        <div className=" rounded-3xl inline-flex flex-col justify-center items-start gap-6 overflow-hidden">
          <div className="self-stretch flex flex-col justify-start items-center gap-5">
            <div className="w-12 h-12 relative bg-green-100 rounded-2xl">
              <Reply className="w-6 h-6 left-[12px] top-[12px] absolute overflow-hidden text-primary" />
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-1">
              <div className="justify-start">
                <span className="text-gray-500 text-xs font-normal leading-tight">
                  From <b>{questionData.userEmail}</b>
                </span>
              </div>
              <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
                {questionData.questionText}
              </div>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-6 w-full">
            {readOnly ? (
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="h-6 justify-start text-gray-500 text-base font-semibold leading-relaxed">
                  Answer
                </div>
                <div className="self-stretch justify-start text-gray-900 text-base font-semibold leading-relaxed">
                  {questionData.answer?.answerText}
                </div>
              </div>
            ) : (
              <>
                <AnswerForm form={form} />
                <div className="justify-start">
                  <span className="text-gray-500 text-xs font-normal leading-tight">
                    Answer before{' '}
                    <b>{format(expiryDate, 'MMM dd, yyyy HH:mm')}</b>
                  </span>
                </div>
                <div className="self-stretch inline-flex justify-end items-start">
                  <div className="flex justify-start items-center gap-3">
                    <DialogClose asChild>
                      <Button
                        className="w-28 px-5 py-2.5 bg-gray-200 rounded-[39px] flex justify-center items-center gap-1"
                        disabled={form.formState.isSubmitting}
                      >
                        <div className="text-center justify-start text-zinc-800 text-sm font-semibold  leading-normal">
                          CANCEL
                        </div>
                      </Button>
                    </DialogClose>
                    <Button
                      className="w-28 px-5 py-2.5 bg-green-800 rounded-[39px] flex justify-center items-center gap-1"
                      loading={form.formState.isSubmitting}
                      onClick={handleSubmit}
                    >
                      <div className="text-center justify-start text-stone-50 text-sm font-semibold  leading-normal">
                        SEND
                      </div>
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

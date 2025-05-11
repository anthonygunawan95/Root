import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { rejectQuestionFormSchema } from '../constants'
import { z } from 'zod'
import {
  Question,
  useRejectQuestionMutation,
} from '@/queries/generated/graphql'

export type UseRejectQuestionFormProps = {
  questionData: Question
  onSuccess?: () => void
  onError?: (error: any) => void
}

type Inputs = z.infer<typeof rejectQuestionFormSchema>

export default function useRejectQuestionForm({
  questionData,
  onSuccess,
  onError,
}: UseRejectQuestionFormProps) {
  const form = useForm<Inputs>({
    resolver: zodResolver(rejectQuestionFormSchema),
    defaultValues: {
      questionID: questionData?.id,
      reasonRejected: '',
    },
  })

  useEffect(() => {
    if (questionData) {
      form.setValue('questionID', questionData?.id)
    }
  }, [questionData])

  const [rejectQuestion, { loading }] = useRejectQuestionMutation()

  const handleSubmit = async (data: Inputs) => {
    try {
      let response

      response = await rejectQuestion({
        variables: {
          input: data,
        },
      })

      if (!response) {
        throw new Error('Failed to reject question')
      }

      onSuccess?.()
      return true
    } catch (err) {
      onError?.(err)
      return false
    }
  }

  return {
    form,
    loading,
    handleSubmit: form.handleSubmit(handleSubmit),
  } as const
}

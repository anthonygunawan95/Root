import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { answerFormSchema } from '../constants'
import { z } from 'zod'
import { Question } from '@/queries/generated/graphql'
import { useCreateAnswer } from './useCreateAnswer'

export type UseAnswerFormProps = {
  questionData: Question
  onSuccess?: () => void
  onError?: (error: any) => void
}

type Inputs = z.infer<typeof answerFormSchema>

export default function useAnswerForm({
  questionData,
  onSuccess,
  onError,
}: UseAnswerFormProps) {
  const form = useForm<Inputs>({
    resolver: zodResolver(answerFormSchema),
    defaultValues: {
      questionID: questionData?.id,
      answerText: '',
    },
  })

  useEffect(() => {
    if (questionData) {
      form.setValue('questionID', questionData?.id)
    }
  }, [questionData])

  const [loading, setLoading] = useState(false)

  const { createAnswer, loading: submitting } = useCreateAnswer()

  const handleSubmit = async (data: Inputs) => {
    setLoading(true)
    try {
      let response

      response = await createAnswer({
        variables: {
          input: data,
        },
      })

      if (!response) {
        throw new Error('Failed to create answer')
      }

      onSuccess?.()
      return true
    } catch (err) {
      onError?.(err)
      return false
    } finally {
      setLoading(false)
    }
  }

  return {
    form,
    loading,
    handleSubmit: form.handleSubmit(handleSubmit),
  } as const
}

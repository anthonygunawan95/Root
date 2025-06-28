import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { z } from 'zod'
import {
  CalendarBookingFragment,
  Question,
  useRejectQuestionMutation,
} from '@/queries/generated/graphql'
import { rejectBookingFormSchema } from '../constants'
import { useUpdateBookingStatus } from './useUpdateBookingStatus'

export type UseRejectBookingFormProps = {
  bookingID: string
  onSuccess?: () => void
  onError?: (error: any) => void
}

type Inputs = z.infer<typeof rejectBookingFormSchema>

export default function useRejectBookingForm({
  bookingID,
  onSuccess,
  onError,
}: UseRejectBookingFormProps) {
  const form = useForm<Inputs>({
    resolver: zodResolver(rejectBookingFormSchema),
    defaultValues: {
      bookingID,
      reasonRejected: '',
    },
  })

  const { rejectBooking, loading } = useUpdateBookingStatus({ bookingID })

  useEffect(() => {
    if (bookingID) {
      form.setValue('bookingID', bookingID)
    }
  }, [bookingID])

  const handleSubmit = async (data: Inputs) => {
    try {
      await rejectBooking(data.reasonRejected)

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

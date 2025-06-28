import {
  useUpdateQuestionPublicityMutation,
  Question,
  CalendarBookingFragment,
} from '@/queries/generated/graphql'
import { Button, toast } from '@setia/ui'
import { Check, Pin } from 'lucide-react'
import { useApolloClient } from '@apollo/client'
import { useUpdateBookingStatus } from '../hooks/useUpdateBookingStatus'

export default function ApproveButton({
  bookingID,
  type,
}: {
  bookingID: string
  type: 'booking' | 'calendar'
}) {
  const { approveBooking, loading } = useUpdateBookingStatus({ bookingID })

  if (type === 'booking') {
    return (
      <Button
        variant="ghost"
        className="border-0 text-green-700 font-bold"
        onClick={approveBooking}
      >
        <Check className="w-4 h-4 mr-1" />
        APPROVE
      </Button>
    )
  }

  if (type === 'calendar') {
    return (
      <Button
        className="flex-1 h-10 px-5 py-2.5 bg-green-700 rounded-[39px] flex justify-center items-center gap-1"
        onClick={approveBooking}
      >
        <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
          APPROVE
        </div>
      </Button>
    )
  }
}

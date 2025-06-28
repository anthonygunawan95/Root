import { CalendarBookingFragment } from '@/queries/generated/graphql'
import { toast } from '@setia/ui'
import DeleteConfirmationDialog from '@/components/DeleteConfirmationDialog'
import useRejectBookingForm from '../hooks/useRejectBookingForm'
import RejectBookingForm from './RejectBookingForm'

type Props = {
  triggerComponent: React.ReactNode
  bookingID: string
}
export default function RejectBookingDialog({
  triggerComponent,
  bookingID,
}: Props) {
  const { form, handleSubmit } = useRejectBookingForm({
    bookingID,
    onError: (error) => {
      toast({
        title: 'Error rejecting booking',
        description: error.message,
      })
    },
  })

  return (
    <DeleteConfirmationDialog
      triggerComponent={triggerComponent}
      formComponent={<RejectBookingForm form={form} />}
      title="Reject this session?"
      description={`If you reject this session, the supporter will be notified and fully refunded. Let them know why you’re unable to proceed.`}
      loading={form.formState.isSubmitting}
      onSubmit={handleSubmit}
      submitText="Reject"
    />
  )
}

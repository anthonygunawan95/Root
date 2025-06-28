import { Form, SelectFormField } from '@setia/ui'
import useRejectBookingForm from '../hooks/useRejectBookingForm'
import { REJECT_REASONS } from '../constants'

type Props = {
  form: ReturnType<typeof useRejectBookingForm>['form']
}

export default function RejectBookingForm({ form }: Props) {
  return (
    <Form {...form}>
      <form className="space-y-3 w-full">
        <SelectFormField
          name="reasonRejected"
          label="Reason"
          width="full"
          placeholder="Select reason"
          items={REJECT_REASONS}
        />
      </form>
    </Form>
  )
}

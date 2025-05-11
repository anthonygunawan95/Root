import { Form, SelectFormField } from '@setia/ui'
import useRejectQuestionForm from '../hooks/useRejectQuestionForm'
import { REJECT_REASONS } from '../constants'

type Props = {
  form: ReturnType<typeof useRejectQuestionForm>['form']
}

export default function RejectQuestionForm({ form }: Props) {
  console.log(
    'form',
    form.formState.errors,
    form.formState.isValid,
    form.getValues()
  )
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

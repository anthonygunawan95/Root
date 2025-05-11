import { Form, TextAreaFormField } from '@setia/ui'
import useAnswerForm from '../hooks/useAnswerForm'

type Props = {
  form: ReturnType<typeof useAnswerForm>['form']
}
export default function AnswerForm({ form }: Props) {
  return (
    <Form {...form}>
      <form className="space-y-3">
        <TextAreaFormField name="answerText" label="Answer" />
      </form>
    </Form>
  )
}

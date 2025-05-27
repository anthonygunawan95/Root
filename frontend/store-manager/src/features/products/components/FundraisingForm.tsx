import {
  CurrencyFormField,
  DatePickerFormField,
  DateRangeButton,
  SingleFileFormField,
  Switch,
} from '@setia/ui'
import { useState } from 'react'
import useProductForm from '../hooks/useProductForm'
import { ProductStatus } from '@/queries/generated/graphql'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
  formType: 'create' | 'update'
}

export default function FundraisingForm({ form, formType }: Props) {
  const deadline = form.watch('deadline')
  const [enableDeadline, setEnableDeadline] = useState(!!deadline)
  const isDisabled =
    formType === 'update' && form.getValues('status') === ProductStatus.Active

  return (
    <div className="space-y-4">
      <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 space-y-4 overflow-hidden">
        <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
          Set Your Goal
        </div>
        <div className="self-stretch flex flex-col justify-start items-start">
          <div className="w-[524px] justify-start text-zinc-800 text-base font-semibold leading-relaxed">
            Let your fans know what you're aiming for and how they can help
          </div>
          <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
            This section helps you define the “how much” and “until when”
            clearly, so your supporters feel confident contributing.
          </div>
        </div>

        <CurrencyFormField
          name="amount"
          label="Fundraising Target (IDR)"
          required
          width="full"
          placeholder="0"
          disabled={isDisabled}
        />

        <div className="relative">
          <DatePickerFormField
            name="deadline"
            disabled={!enableDeadline || isDisabled}
            label="Deadline (Optional)"
            placeholder="dd/mm/yyyy"
          />
          <Switch
            checked={enableDeadline}
            disabled={isDisabled}
            className="data-[state=checked]:bg-green-700 scale-75 absolute top-[2px] left-[128px]"
            onCheckedChange={() => setEnableDeadline(!enableDeadline)}
          />
        </div>
      </div>
    </div>
  )
}

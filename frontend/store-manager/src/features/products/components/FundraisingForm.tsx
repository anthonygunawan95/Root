import {
  CurrencyFormField,
  DatePickerFormField,
  DateRangeButton,
  SingleFileFormField,
} from '@setia/ui'

export default function FundraisingForm() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Fundraising Details</h2>

      <div className="grid grid-cols-2 gap-3">
        <CurrencyFormField
          name="amount"
          label="Target Amount"
          required
          width="full"
        />

        <DatePickerFormField
          name="deadline"
          label="Deadline"
          placeholder="Select deadline"
          required
        />
      </div>
    </div>
  )
}

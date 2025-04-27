import { TextFormField } from '@setia/ui'
import useProductForm from '../hooks/useProductForm'
import { useEffect } from 'react'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
}

export default function LinkForm({ form }: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Link Details</h2>

      <div className="grid grid-cols-1 gap-3">
        <TextFormField name="url" label="Link" required width="full" />
      </div>
    </div>
  )
}

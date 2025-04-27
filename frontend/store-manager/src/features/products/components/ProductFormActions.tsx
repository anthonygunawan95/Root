import { Link } from 'react-router-dom'
import { Button } from '@setia/ui'
import useProductForm from '../hooks/useProductForm'

type Props = {
  handleSaveAndPublish: () => void
  handleSaveAsDraft: () => void
  form: ReturnType<typeof useProductForm>['form']
}

export default function ProductFormActions({
  handleSaveAndPublish,
  handleSaveAsDraft,
  form,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      {/* todo: change to component */}

      <Link to={'/store'}>
        <Button
          variant="ghost"
          className="font-semibold bg-transparent border-0 text-sm uppercase gap-2 shadow-sm px-5 py-2.5 rounded-[39px] text-gray-500"
          loading={form.formState.isSubmitting}
        >
          Discard
        </Button>
      </Link>
      <Button
        variant="secondary"
        onClick={handleSaveAsDraft}
        className="font-semibold bg-gray-200 text-sm uppercase gap-2 shadow-sm px-5 py-2.5 rounded-[39px] text-zinc-800"
        loading={form.formState.isSubmitting}
      >
        Save as Draft
      </Button>
      <Button
        variant="primary"
        loading={form.formState.isSubmitting}
        onClick={handleSaveAndPublish}
        className={
          'font-semibold text-sm uppercase gap-2 shadow-sm px-5 py-2.5 rounded-[39px] text-black-50'
        }
      >
        Save & Publish
      </Button>
    </div>
  )
}

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from '@setia/ui'
import { AlertCircle } from 'lucide-react'

type Props = {
  triggerComponent: React.ReactNode
  formComponent?: React.ReactNode
  title: string
  description: string
  loading: boolean
  submitText?: string
  onSubmit: () => void
}

export default function DeleteConfirmationDialog({
  triggerComponent,
  formComponent,
  title,
  description,
  loading,
  onSubmit,
  submitText = 'Delete',
}: Props) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>{triggerComponent}</AlertDialogTrigger>
      <AlertDialogContent
        className="text-black w-[400px]"
        aria-describedby="description"
      >
        <div className="self-stretch flex flex-col justify-start items-center gap-5">
          <div className="w-12 h-12 relative bg-red-100 rounded-2xl">
            <div
              data-name="warning"
              className="w-6 h-6 left-[12px] top-[12px] absolute overflow-hidden"
            >
              <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-center gap-2">
            <AlertDialogTitle className="self-stretch text-center justify-start text-zinc-800 text-xl font-bold leading-9">
              {title}
            </AlertDialogTitle>
            <div className="self-stretch text-center justify-start text-gray-500 text-base font-normal leading-relaxed">
              {description}
            </div>
            {formComponent}
          </div>
        </div>
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <AlertDialogCancel
            disabled={loading}
            className="flex-1 px-5 py-2.5 bg-gray-200 rounded-[39px] flex justify-center items-center gap-1"
          >
            <div className="text-center justify-start text-zinc-800 text-sm font-semibold leading-normal">
              Cancel
            </div>
          </AlertDialogCancel>
          <AlertDialogAction className="flex-1 px-5 py-2.5 bg-red-500 rounded-[39px] flex justify-center items-center gap-1">
            <Button width="full" loading={loading} onClick={onSubmit}>
              <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
                {submitText}
              </div>
            </Button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

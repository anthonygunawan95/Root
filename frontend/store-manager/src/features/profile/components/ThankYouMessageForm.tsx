import { Textarea, TextAreaFormField } from '@setia/ui'
import { useStore } from '@/features/store/hooks'
import useProfileForm from '../hooks/useProfileForm'
import { AlertCircle } from 'lucide-react'
import { useEffect } from 'react'

type Props = {
  form: ReturnType<typeof useProfileForm>['form']
  store: ReturnType<typeof useStore>['store']
}

export default function ThankYouMessageForm({ form, store }: Props) {
  useEffect(() => {
    form.setValue('thankyouMessage', store?.thankyouMessage || '')
  }, [store])

  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <div className="text-zinc-800 text-xl font-bold leading-9">
          Customize your Thank You Message
        </div>
        <div className="flex flex-col gap-2 w-full">
          <TextAreaFormField
            name="thankyouMessage"
            labelClassname="text-zinc-800 text-base font-semibold"
            descriptionClassName="text-zinc-800 text-sm font-normal"
            placeholder="Example: Thank you so much for your support! It means the world to me. Stay awesome and I hope you enjoy what I create."
            label="Say something kind when a fan supports you"
            rows={5}
            description="This message will be shown after purchase, tip, or interaction."
          />
        </div>
        <div className="self-stretch inline-flex justify-start items-start gap-2">
          <div className="h-6 flex justify-start items-center gap-2.5">
            <AlertCircle className="w-5 h-5 fill-neutral-400 text-white" />
          </div>
          <div className="flex-1 text-zinc-800 text-base font-normal">
            This message will appear in confirmation emails and on the success
            screen after payment or support.
          </div>
        </div>
      </div>
    </div>
  )
}

import { Form, toast } from '@setia/ui'
import useProfileForm from '../hooks/useProfileForm'
import StoreProfileForm from './StoreProfileForm'
import SocialLinkForm from './SocialLinkForm'
import ServiceFeeForm from './ServiceFeeForm'
import { useStore } from '@/features/store/hooks'
import ThankYouMessageForm from './ThankYouMessageForm'
import AvatarForm from './AvatarForm'
import { ReferralCodeCard } from './ReferralCodeCard'

type Props = {
  form: ReturnType<typeof useProfileForm>['form']
}

export default function ProfileForm({ form }: Props) {
  const { store } = useStore()

  return (
    <Form {...form}>
      <form>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <div className="flex flex-col gap-6">
              {/* Store */}
              <StoreProfileForm form={form} store={store} />

              {/* Referral code */}
              <ReferralCodeCard />

              {/* social link */}
              <SocialLinkForm form={form} store={store} />

              {/* service fee */}
              <ServiceFeeForm form={form} store={store} />

              {/* thankyou message */}
              <ThankYouMessageForm form={form} store={store} />
            </div>
          </div>

          <div className="col-span-4">
            <div className="p-6 w-full bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-center items-start gap-6 overflow-hidden">
              <AvatarForm form={form} store={store} />
            </div>
          </div>
        </div>
      </form>
    </Form>
  )
}

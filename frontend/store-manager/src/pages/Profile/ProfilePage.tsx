import PageHeading from '@/components/PageHeading'
import ProfileForm from '@/features/profile/components/ProfileForm'
import useProfileForm from '@/features/profile/hooks/useProfileForm'
import { Button, toast } from '@setia/ui'

export default function ProfilePage() {
  const { form, handleSubmit } = useProfileForm({
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Profile updated successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Error updating profile',
      })
    },
  })

  return (
    <div className="bg-black-50 rounded-3xl h-full p-6 overflow-auto">
      <div className="text-black flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <PageHeading
            title="Edit Profile"
            breadcrumbs={[
              { name: 'Dashboard', href: '/' },
              { name: 'Edit Profile' },
            ]}
          />
          <div className="inline-flex justify-start items-start gap-3">
            <Button
              className="w-24 px-5 py-2.5 bg-green-700 rounded-[39px] flex justify-center items-center gap-1 cursor-pointer"
              onClick={handleSubmit}
              loading={form.formState.isSubmitting}
            >
              <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
                SAVE
              </div>
            </Button>
          </div>
        </div>

        <ProfileForm form={form} />
      </div>
    </div>
  )
}

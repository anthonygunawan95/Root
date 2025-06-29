import PageHeading from '@/components/PageHeading'
import { useAuthState } from '@/state'

export const DashboardHeading = () => {
  const { firstName } = useAuthState()

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="flex justify-between items-start gap-16">
          <PageHeading
            title={`Hey ${firstName},`}
            subtitle="What tool are you working on?"
          />
        </div>
      </div>
    </div>
  )
}

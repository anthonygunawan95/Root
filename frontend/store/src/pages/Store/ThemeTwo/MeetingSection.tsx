import { Store_Products } from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { Button } from '@setia/ui'

interface Props {
  calendar: Store_Products
}

const MeetingSection = ({ calendar }: Props) => {
  const { setSelectedProduct } = useStoreState()

  return (
    <section className="px-4 pt-6 pb-10 bg-[#282828] text-white rounded-b-3xl mb-4">
      <h3 className="font-semibold text-center text-xl mb-2">
        {calendar?.name}
      </h3>
      <p className="text-sm text-center text-[#9d9fa1] mb-2">
        {calendar?.description}
      </p>

      <div className="flex gap-2 mt-4">
        <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
          <span className="text-lg font-medium text-[#282828]">10</span>
          <div className="text-xs text-[#282828]">Day</div>
        </div>
        <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
          <span className="text-lg font-medium text-[#282828]">Apr</span>
          <div className="text-xs text-[#282828]">Month</div>
        </div>
        <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
          <span className="text-lg font-medium text-[#282828]">25</span>
          <div className="text-xs text-[#282828]">Year</div>
        </div>
      </div>

      <div className="border border-[#444444] bg-white rounded-lg p-3 text-center mt-3">
        <span className="text-lg font-medium text-[#282828]">
          10:30 PM — 11:00 PM
        </span>
        <div className="text-xs text-[#282828]">Time</div>
      </div>

      <Button
        className="w-full mt-3 rounded-xl bg-[#a27035] text-white text-sm p-4"
        size="xl"
        onClick={() => setSelectedProduct(calendar)}
      >
        {calendar?.ctaText}
      </Button>
    </section>
  )
}

export default MeetingSection

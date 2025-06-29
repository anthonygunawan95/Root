import { useStoreState } from '@/state'
import { Button } from '@setia/ui'
import { XIcon } from 'lucide-react'

export default function MeetingForm() {
  const { setSelectedProduct } = useStoreState()

  return (
    <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>
      <div className="relative rounded-t-3xl overflow-y-auto max-h-[calc(90dvh)] pb-[84px] w-full">
        asd
      </div>
    </div>
  )
}

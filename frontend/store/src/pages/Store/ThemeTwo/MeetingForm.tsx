import { useStoreState } from '@/state'
import { Button } from '@setia/ui'
import { XIcon } from 'lucide-react'

export default function MeetingForm() {
  const { setSelectedProduct, selectedProduct } = useStoreState()

  console.log('selectedProduct: ', selectedProduct)

  return (
    <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>
      <div className="self-stretch w-full py-6 bg-zinc-800 rounded-tl-3xl rounded-tr-3xl inline-flex flex-col justify-end items-center gap-6 overflow-hidden">
        <div className="self-stretch px-6 flex flex-col justify-start items-start gap-1">
          <div className="self-stretch flex flex-col justify-start items-start gap-1">
            <div className="self-stretch flex flex-col justify-start items-start gap-1">
              <div className="self-stretch justify-center text-white text-base font-bold leading-normal">
                {selectedProduct?.name}
              </div>
              <div className="self-stretch justify-center text-white text-xl font-bold leading-9">
                {selectedProduct?.price}
              </div>
            </div>
            <div className="self-stretch justify-center text-stone-50 text-xs font-normal leading-none">
              {selectedProduct?.description}
            </div>
          </div>
        </div>
        <div className="self-stretch px-6 flex flex-col justify-start items-start gap-1">
          <div className="self-stretch flex flex-col justify-start items-start gap-1">
            <div className="self-stretch justify-center text-stone-50 text-base font-bold leading-normal">
              10 April 2025, 10.30 PM - 11.00 PM
            </div>
          </div>
        </div>
        <div className="px-6 w-full flex flex-col justify-center items-start gap-6 overflow-hidden">
          <div className="self-stretch flex flex-col justify-start items-start gap-2">
            <div className="self-stretch justify-start text-stone-300 text-sm font-semibold leading-snug">
              Email
            </div>
            <div className="self-stretch px-4 py-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-300 inline-flex justify-start items-center gap-2 overflow-hidden">
              <div className="flex-1 flex justify-start items-center gap-2">
                <div className="flex-1 justify-start text-zinc-800 text-sm font-normal leading-snug">
                  budirahman@email.com
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 w-full pb-5 flex flex-col justify-center items-start gap-6 overflow-hidden">
          <div className="self-stretch h-12 px-7 py-3 bg-yellow-700 rounded-xl inline-flex justify-center items-center gap-2">
            <div className="text-center justify-start text-white text-base font-semibold leading-7">
              Book Now
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

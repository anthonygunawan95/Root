import { PRODUCT_TYPES } from '@/features/products/constants'
import { FEE_TAKERS } from '../constants'
import useProfileForm from '../hooks/useProfileForm'
import { useStore } from '@/features/store/hooks'
import { AlertCircle } from 'lucide-react'
import { useEffect } from 'react'

type Props = {
  form: ReturnType<typeof useProfileForm>['form']
  store: ReturnType<typeof useStore>['store']
}

export default function ServiceFeeForm({ form, store }: Props) {
  const serviceFees = form.watch('serviceFees')

  useEffect(() => {
    if (store?.user?.service_fees) {
      const formatted = store.user.service_fees.map((fee: any) => ({
        ID: fee.ID,
        productType: fee.productType,
        feeTaker: fee.feeTaker,
      }))
      form.setValue('serviceFees', formatted)
    }
  }, [store])

  const handleFeeChange = (productType: string, feeTaker: string) => {
    const updated = serviceFees.map((fee) =>
      fee.productType === productType ? { ...fee, feeTaker } : fee
    )
    form.setValue('serviceFees', updated)
  }

  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <div className="justify-start text-zinc-800 text-xl font-bold leading-9">
          Payment Gateway Settings
        </div>
        <div className="self-stretch flex flex-col justify-start items-start gap-6">
          <div className="self-stretch flex flex-col justify-start items-start gap-2">
            <div className="self-stretch flex flex-col justify-start items-start">
              <div className="justify-start text-zinc-800 text-base font-semibold leading-relaxed">
                Service fees
              </div>
              <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
                Who will cover the costs?
              </div>
            </div>

            {serviceFees?.map((fee) => (
              <div
                key={fee.productType}
                className="self-stretch flex flex-col justify-start items-start gap-2"
              >
                <div className="self-stretch h-12 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-300 inline-flex justify-start items-center gap-2 overflow-hidden">
                  <div className="flex-1 flex justify-start items-center gap-2">
                    <div className="flex-1 justify-start text-zinc-800 text-base font-bold leading-relaxed">
                      {
                        PRODUCT_TYPES[
                          fee.productType as keyof typeof PRODUCT_TYPES
                        ].label
                      }
                    </div>
                    <div className="flex justify-start items-center gap-6">
                      {FEE_TAKERS.map((feeTaker) => (
                        <div
                          key={feeTaker}
                          className="flex justify-start items-center gap-2 cursor-pointer"
                          onClick={() =>
                            handleFeeChange(
                              fee.productType,
                              feeTaker.toLowerCase()
                            )
                          }
                        >
                          {fee.feeTaker.toLowerCase() ===
                          feeTaker.toLowerCase() ? (
                            <div className="w-5 h-5 relative bg-green-100 rounded-[10px] outline outline-2 outline-offset-[-2px] outline-green-700 overflow-hidden">
                              <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-green-700 rounded-full" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 relative rounded-[10px] border-2 border-gray-500" />
                          )}
                          <div className="text-zinc-800 text-base font-normal">
                            {feeTaker}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="self-stretch inline-flex justify-start items-start gap-2">
            <div className="h-6 flex justify-start items-center gap-2.5">
              <AlertCircle className="w-5 h-5 fill-neutral-400 text-white" />
            </div>
            <div className="flex-1 text-zinc-800 text-base font-normal">
              Each payment gateway has different fees (fixed fees and/or
              percentages). If you choose to have the service fee covered by the
              creator, it will be deducted from the support you receive, not
              from the supporter.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

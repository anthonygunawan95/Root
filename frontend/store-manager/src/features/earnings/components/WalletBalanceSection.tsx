import { formatThousandSeparator } from '@/utils/function'
import { useEarningsState } from '../hooks/useEarningsState'
import { Button } from '@setia/ui'

export const WalletBalanceSection = () => {
  const { balance, setWithdrawalPopupVisible } = useEarningsState()

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-start gap-6 overflow-hidden col-span-2 min-w-[350px]">
      <div className="justify-start text-zinc-800 text-base font-['Inter'] leading-9 flex flex-col gap-4 w-full h-full">
        <div className="flex flex-col gap-0">
          <p>Available for pay out (IDR)</p>
          <p className="text-3xl font-bold text-primary-300">
            {formatThousandSeparator(balance)}
          </p>
        </div>
        <div className="flex flex-col gap-0">
          <p>Available soon</p>
          <p className="text-base">0</p>
        </div>
        <div className="flex flex-col gap-0">
          <p>Destination</p>
          <p className="text-base font-bold">Bank Central Asia</p>
        </div>
      </div>
      <Button
        width="full"
        variant="primary"
        size="lg"
        className="w-full rounded-full mt-2 !h-14"
        onClick={() => setWithdrawalPopupVisible(true)}
      >
        Pay Out
      </Button>
    </div>
  )
}

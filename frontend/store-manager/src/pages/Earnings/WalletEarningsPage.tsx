import PageHeading from '@/components/PageHeading'
import { RevenueDailyChart } from '@/features/earnings/components/RevenueDailyChart'
import { WalletBalanceSection } from '@/features/earnings/components/WalletBalanceSection'
import { WalletEarningsStatus } from '@/features/earnings/components/WalletEarningsStatus'
import { WithdrawalPopup } from '@/features/earnings/components/WithdrawalPopup'
import { WithdrawalsHistory } from '@/features/earnings/components/WithdrawalsHistory'
import { WithdrawalSuccessPopup } from '@/features/earnings/components/WithdrawalSuccessPopup'
import { useEarningsState } from '@/features/earnings/hooks/useEarningsState'
import { usePayments } from '@/features/earnings/hooks/usePayments'
import { useAuthState } from '@/state'
import { useEffect } from 'react'

export const WalletEarningsPage = () => {
  const { firstName } = useAuthState()
  const { getPaymentWithdrawals, getBalance, getPaymentOrders } = usePayments()
  const { selectedTimeframe, balance } = useEarningsState()

  useEffect(() => {
    getBalance()
    getPaymentOrders(Number(7))
  }, [])

  console.log('balance', balance)

  useEffect(() => {
    getPaymentWithdrawals(Number(selectedTimeframe))
  }, [selectedTimeframe])

  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="text-black flex flex-col gap-8">
        <PageHeading
          title={`Hey ${firstName},`}
          subtitle="Here's how your fans are supporting you"
        />
      </div>
      <div className="flex gap-4">
        <RevenueDailyChart />
        <WalletBalanceSection />
      </div>
      <WalletEarningsStatus />
      <WithdrawalsHistory />
      <WithdrawalPopup />
      <WithdrawalSuccessPopup />
    </div>
  )
}

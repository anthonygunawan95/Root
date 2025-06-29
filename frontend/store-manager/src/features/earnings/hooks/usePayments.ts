import {
  Order,
  useBalanceLazyQuery,
  usePaymentOrdersLazyQuery,
  usePaymentWithdrawalsLazyQuery,
  Withdrawal,
} from '@/queries/generated/graphql'
import { useEarningsState } from './useEarningsState'

export const usePayments = () => {
  const [
    _getPaymentOrders,
    {
      data: paymentOrdersData,
      loading: paymentOrdersLoading,
      error: paymentOrdersError,
    },
  ] = usePaymentOrdersLazyQuery()
  const [
    _getPaymentWithdrawals,
    {
      data: paymentWithdrawalsData,
      loading: paymentWithdrawalsLoading,
      error: paymentWithdrawalsError,
    },
  ] = usePaymentWithdrawalsLazyQuery()
  const { setOrders, setWithdrawals, setBalance } = useEarningsState()
  const [
    _getBalance,
    { data: balanceData, loading: balanceLoading, error: balanceError },
  ] = useBalanceLazyQuery()

  const getPaymentOrders = async (period: number) => {
    try {
      console.log('getPaymentOrders', period)
      const { data } = await _getPaymentOrders({
        variables: {
          period,
        },
      })

      const orders = data?.orders ?? []
      if (orders) {
        setOrders(orders as Order[])
      }
      return orders
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const getPaymentWithdrawals = async (period: number) => {
    try {
      const { data } = await _getPaymentWithdrawals({
        variables: { period },
      })

      const withdrawals = data?.withdrawals ?? []
      if (withdrawals) {
        console.log('usePayments withdrawals', withdrawals)
        setWithdrawals(withdrawals as Withdrawal[])
      }
      return withdrawals
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const getBalance = async () => {
    const { data } = await _getBalance()
    console.log('usePayments balance', data)
    if (data?.balance) {
      setBalance(data.balance)
    }
    return data?.balance
  }

  return {
    getPaymentOrders,
    paymentOrdersData,
    paymentOrdersLoading,
    paymentOrdersError,
    getPaymentWithdrawals,
    paymentWithdrawalsData,
    paymentWithdrawalsLoading,
    paymentWithdrawalsError,
    getBalance,
    balanceData,
    balanceLoading,
    balanceError,
  }
}

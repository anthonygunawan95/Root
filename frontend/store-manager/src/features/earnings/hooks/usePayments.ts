import {
  Order,
  useAllPaymentWithdrawalsLazyQuery,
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
  const [
    _getAllPaymentWithdrawals,
    {
      data: allPaymentWithdrawalsData,
      loading: allPaymentWithdrawalsLoading,
      error: allPaymentWithdrawalsError,
    },
  ] = useAllPaymentWithdrawalsLazyQuery()
  const { setOrders, setWithdrawals, setBalance, setBankAccount } =
    useEarningsState()
  const [
    _getBalance,
    { data: balanceData, loading: balanceLoading, error: balanceError },
  ] = useBalanceLazyQuery()

  const getPaymentOrders = async (periodInDays: number) => {
    try {
      console.log('getPaymentOrders', periodInDays)

      const now = new Date()
      const start = new Date(now.getTime() - periodInDays * 24 * 60 * 60 * 1000)

      const { data } = await _getPaymentOrders({
        variables: {
          startDate: start.toISOString(),
          endDate: now.toISOString(),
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

  const getPaymentOrdersByDate = async ({
    startDate,
    endDate,
  }: {
    startDate: Date
    endDate: Date
  }) => {
    try {
      const { data } = await _getPaymentOrders({
        variables: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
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
        setWithdrawals(
          withdrawals.filter(
            (withdrawal) => withdrawal.status !== 'PENDING'
          ) as Withdrawal[]
        )
      }
      return withdrawals
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const getAllPaymentWithdrawals = async () => {
    try {
      const { data } = await _getAllPaymentWithdrawals()

      const withdrawals = data?.allWithdrawals ?? []
      if (withdrawals) {
        console.log('usePayments withdrawals', withdrawals)
        setWithdrawals(
          withdrawals.filter(
            (withdrawal) => withdrawal.status !== 'PENDING'
          ) as Withdrawal[]
        )
      }
      return withdrawals
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const getBalance = async () => {
    const { data } = await _getBalance({ fetchPolicy: 'network-only' })
    setBalance(data?.balance || 0)
    return data?.balance
  }

  return {
    getPaymentOrders,
    getPaymentOrdersByDate,
    paymentOrdersData,
    paymentOrdersLoading,
    paymentOrdersError,

    getPaymentWithdrawals,
    paymentWithdrawalsData,
    paymentWithdrawalsLoading,
    paymentWithdrawalsError,

    getAllPaymentWithdrawals,
    allPaymentWithdrawalsData,
    allPaymentWithdrawalsLoading,
    allPaymentWithdrawalsError,

    getBalance,
    balanceData,
    balanceLoading,
    balanceError,
  }
}

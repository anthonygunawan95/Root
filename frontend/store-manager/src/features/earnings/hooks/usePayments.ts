import {
  Order,
  useAllPaymentOrdersLazyQuery,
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
    _getAllPaymentOrders,
    {
      data: allPaymentOrdersData,
      loading: allPaymentOrdersLoading,
      error: allPaymentOrdersError,
    },
  ] = useAllPaymentOrdersLazyQuery()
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

  const getPaymentOrders = async (periodInDays: number | string) => {
    console.log('getPaymentOrders', periodInDays)
    try {
      if (periodInDays === 'all') {
        const { data } = await _getAllPaymentOrders()
        const orders = data?.allOrders ?? []
        if (orders) {
          setOrders(orders as Order[])
        }
        return orders
      }

      const now = new Date()
      const start = new Date(
        now.getTime() - (Number(periodInDays) || 7) * 24 * 60 * 60 * 1000
      )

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

  const getPaymentWithdrawals = async (period: number | string) => {
    try {
      if (period === 'all') {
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
      }

      const { data } = await _getPaymentWithdrawals({
        variables: { period: Number(period) || 30 },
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

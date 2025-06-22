import {
  Order,
  PaymentOrdersQuery,
  PaymentWithdrawalsQuery,
  Withdrawal,
} from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'
import { useState } from 'react'

// orders
const _ordersAtom = atom<Order[]>([])

// withdrawals
const _withdrawalsAtom = atom<Withdrawal[]>([])

// withdrawal status
const _withdrawalStatusAtom = atom('all')

// timeframe
const _timeframeAtom = atom('7')

// balance
const _balanceAtom = atom<number>(0)

export const useEarningsState = () => {
  // orders
  const [orders, setOrders] = useAtom(_ordersAtom)

  // withdrawals
  const [withdrawals, setWithdrawals] = useAtom(_withdrawalsAtom)

  // withdrawal status
  const [withdrawalStatus, setWithdrawalStatus] = useAtom(_withdrawalStatusAtom)

  // timeframe
  const [selectedTimeframe, setSelectedTimeframe] = useAtom(_timeframeAtom)

  // balance
  const [balance, setBalance] = useAtom(_balanceAtom)

  return {
    // orders
    orders,
    setOrders,

    // withdrawals
    withdrawals,
    setWithdrawals,

    // withdrawal status
    withdrawalStatus,
    setWithdrawalStatus,

    // timeframe
    selectedTimeframe,
    setSelectedTimeframe,

    // balance
    balance,
    setBalance,
  }
}

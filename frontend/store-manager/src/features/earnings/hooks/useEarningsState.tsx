import {
  BankAccount,
  BankAccountFragment,
  Order,
  PaymentOrdersQuery,
  PaymentWithdrawalsQuery,
  Withdrawal,
} from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'
import { useState } from 'react'
import type { DateRange } from 'react-day-picker'

// orders
const _ordersAtom = atom<Order[]>([])

// withdrawals
const _withdrawalsAtom = atom<Withdrawal[]>([])

// withdrawal status
const _withdrawalStatusAtom = atom('all')
const _withdrawalPopupVisibleAtom = atom(false)
const _withdrawalTypeAtom = atom('regular')
const _instantWithdrawalFeeAtom = atom(5000)
const _withdrawalSuccessPopupVisibleAtom = atom(false)

// timeframe
const _timeframeAtom = atom('all')

// balance
const _balanceAtom = atom<number>(0)
const _withdrawnBalanceAtom = atom<number>(0)

// date range (for custom mode)
const _customDateRangeAtom = atom<DateRange | undefined>(undefined)

// filter mode: preset or custom
const _filterModeAtom = atom<'preset' | 'custom'>('preset')

// order status filter
const _orderStatusAtom = atom<string>('all') // 'all', 'success', 'cancelled', 'expired'

const _bankAccountAtom = atom<BankAccountFragment | null>(null)

export const useEarningsState = () => {
  // orders
  const [orders, setOrders] = useAtom(_ordersAtom)

  // withdrawals
  const [withdrawals, setWithdrawals] = useAtom(_withdrawalsAtom)

  // withdrawal status
  const [withdrawalStatus, setWithdrawalStatus] = useAtom(_withdrawalStatusAtom)

  // withdrawal popup
  const [withdrawalPopupVisible, setWithdrawalPopupVisible] = useAtom(
    _withdrawalPopupVisibleAtom
  )

  // withdrawal type
  const [withdrawalType, setWithdrawalType] = useAtom(_withdrawalTypeAtom)

  // instant withdrawal fee
  const [instantWithdrawalFee, setInstantWithdrawalFee] = useAtom(
    _instantWithdrawalFeeAtom
  )

  // withdrawal success popup
  const [withdrawalSuccessPopupVisible, setWithdrawalSuccessPopupVisible] =
    useAtom(_withdrawalSuccessPopupVisibleAtom)

  // timeframe
  const [selectedTimeframe, setSelectedTimeframe] = useAtom(_timeframeAtom)

  // balance
  const [balance, setBalance] = useAtom(_balanceAtom)
  const [withdrawnBalance, setWithdrawnBalance] = useAtom(_withdrawnBalanceAtom)

  //bank account
  const [bankAccount, setBankAccount] = useAtom(_bankAccountAtom)

  const [customDateRange, setCustomDateRange] = useAtom(_customDateRangeAtom)
  const [filterMode, setFilterMode] = useAtom(_filterModeAtom)
  const [orderStatus, setOrderStatus] = useAtom(_orderStatusAtom)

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
    withdrawnBalance,
    setWithdrawnBalance,

    // withdrawal popup
    withdrawalPopupVisible,
    setWithdrawalPopupVisible,

    // withdrawal type
    withdrawalType,
    setWithdrawalType,

    // instant withdrawal fee
    instantWithdrawalFee,
    setInstantWithdrawalFee,

    // withdrawal success popup
    withdrawalSuccessPopupVisible,
    setWithdrawalSuccessPopupVisible,

    bankAccount,
    setBankAccount,

    customDateRange,
    setCustomDateRange,
    filterMode,
    setFilterMode,
    orderStatus,
    setOrderStatus,
  }
}

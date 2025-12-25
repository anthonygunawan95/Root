// components/WalletBalanceSection.tsx
'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@setia/ui'
import { Plus, Pencil } from 'lucide-react'
import { formatThousandSeparator } from '@/utils/function'
import { useEarningsState } from '../hooks/useEarningsState'
import AddBankAccountDialog from './AddNewBankAccount'
import { useBankAccount } from '../hooks/useBankAccount'
import { useAuthState } from '@/state'
import { useApolloClient } from '@apollo/client'
import { getBankLabel } from '../utils'

export const WalletBalanceSection = () => {
  const { balance, setWithdrawalPopupVisible, bankAccount, setBankAccount } =
    useEarningsState()
  const { userID } = useAuthState()
  const client = useApolloClient()
  const {
    getBankAccount,
    createBankAccount,
    updateBankAccount,
    bankAccountLoading,
  } = useBankAccount()

  const [openAddBankAccount, setOpenAddBankAccount] = useState(false)

  useEffect(() => {
    getBankAccount()
  }, [])

  const hasBank = !!bankAccount
  const bankLabel = getBankLabel(bankAccount)

  console.log('balance', balance)

  // NEW: handler that matches AddBankAccountDialog's onSaved signature (camelCase)
  const handleSaved = async (r: {
    ID?: string
    bankCode: string
    bankName?: string
    accountNumber: string
    accountHolder?: string
  }) => {
    console.log('handleSaved', r)
    if (!userID) return
    if (hasBank && (bankAccount as any)?.ID) {
      await updateBankAccount({
        id: (bankAccount as any).ID,
        bankCode: r.bankCode,
        accountNumber: r.accountNumber,
        accountHolder: r.accountHolder || '',
      })
    } else {
      await createBankAccount({
        bankCode: r.bankCode,
        accountNumber: r.accountNumber,
        accountHolder: r.accountHolder || '',
      })
    }
    setBankAccount({
      bankCode: r.bankCode,
      accountNumber: r.accountNumber,
      userID: userID,
      ID: r.ID || '',
      accountHolder: r.accountHolder || '',
    })
    await client.refetchQueries({ include: ['GetBankAccount'] })
    setOpenAddBankAccount(false)
  }

  // Prefill when editing
  const initialForEdit = hasBank
    ? {
        ID: (bankAccount as any).ID,
        bankCode: (bankAccount as any).bankCode,
        accountNumber: (bankAccount as any).accountNumber,
        accountHolder: (bankAccount as any).accountHolder,
      }
    : null

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-start gap-6 overflow-hidden col-span-2 min-w-[350px]">
      <div className="justify-start text-zinc-800 text-base leading-9 flex flex-col gap-4 w-full h-full">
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
      </div>

      {hasBank ? (
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-0">
            <p>Destination</p>
            <p className="text-base font-bold">
              {bankAccountLoading ? 'Loading…' : bankLabel}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-8 w-8"
            onClick={() => setOpenAddBankAccount(true)}
            aria-label="Edit bank account"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <Button
          className="h-12 px-5 py-2.5 bg-white rounded-[39px] inline-flex justify-center items-center gap-2 text-green-700 w-full"
          onClick={() => setOpenAddBankAccount(true)}
        >
          <Plus className="w-4 h-4 bg-green-700 text-white rounded-full" />
          <div className="text-center text-sm font-semibold leading-normal">
            ADD BANK ACCOUNT
          </div>
        </Button>
      )}

      <Button
        width="full"
        variant="primary"
        size="lg"
        className="w-full rounded-full mt-2 !h-14"
        onClick={() => setWithdrawalPopupVisible(true)}
        // disabled={!hasBank}
      >
        PAY OUT
      </Button>

      <AddBankAccountDialog
        open={openAddBankAccount}
        onOpenChange={setOpenAddBankAccount}
        initial={initialForEdit ?? undefined}
        onSaved={handleSaved} // ✅ matches dialog prop type
      />
    </div>
  )
}

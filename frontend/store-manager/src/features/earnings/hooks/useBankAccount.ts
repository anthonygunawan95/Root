// hooks/useBankAccount.ts
import {
  useGetBankAccountLazyQuery,
  useCreateBankAccountMutation,
  useUpdateBankAccountMutation,
  type CreateBankAccountInput,
  type UpdateBankAccountInput,
} from '@/queries/generated/graphql'
import { useEarningsState } from './useEarningsState'

export const useBankAccount = () => {
  const { setBankAccount } = useEarningsState()

  const [
    _getBankAccount,
    {
      data: bankAccountData,
      loading: bankAccountLoading,
      error: bankAccountError,
    },
  ] = useGetBankAccountLazyQuery()

  const [mutateCreate, { loading: createLoading, error: createError }] =
    useCreateBankAccountMutation()

  const [mutateUpdate, { loading: updateLoading, error: updateError }] =
    useUpdateBankAccountMutation()

  const getBankAccount = async () => {
    const { data } = await _getBankAccount()
    const first = data?.bankAccounts?.[0]

    console.log('first', first)
    if (first) setBankAccount(first)
    return data?.bankAccounts ?? []
  }

  const createBankAccount = async (input: CreateBankAccountInput) => {
    const { data } = await mutateCreate({
      variables: { input },

      update(cache, { data }) {
        if (!data?.createBankAccount) return
        setBankAccount(data.createBankAccount)
      },
    })
    return data?.createBankAccount
  }

  const updateBankAccount = async (input: UpdateBankAccountInput) => {
    const { data } = await mutateUpdate({
      variables: { input },
      update(cache, { data }) {
        if (!data?.updateBankAccount) return
        setBankAccount(data.updateBankAccount)
      },
    })
    return data?.updateBankAccount
  }

  return {
    // queries
    getBankAccount,
    bankAccountData,
    bankAccountLoading,
    bankAccountError,
    // mutations
    createBankAccount,
    updateBankAccount,
    createLoading,
    updateLoading,
    createError,
    updateError,
  }
}

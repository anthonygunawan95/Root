import {
  useReferralCodeLazyQuery,
  useReferralCodeQuery,
} from '@/queries/generated/graphql'

export const useReferralCode = () => {
  const [getReferralCode, { data, loading, error }] = useReferralCodeLazyQuery()

  return {
    referralCode: data?.referralCode || '',
    loading,
    error,
    getReferralCode,
  }
}

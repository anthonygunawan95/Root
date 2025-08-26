import { useRegisterReferralMutation } from '@/queries/generated/graphql'

export const useRegisterReferral = () => {
  const [registerReferral, { loading, error }] = useRegisterReferralMutation()

  return {
    registerReferral,
    loading,
    error,
  }
}

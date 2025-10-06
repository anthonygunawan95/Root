import { BankAccountFragment } from '@/queries/generated/graphql'

export function maskLast4(n: string) {
  const digits = (n || '').replace(/\D/g, '')
  if (!digits) return '***'
  const last4 = digits.slice(-4)
  return `*** ${last4}`
}

export function getBankLabel(bankAccount: BankAccountFragment | null) {
  if (!bankAccount) return ''
  const code = String((bankAccount as any).bankCode || '').toUpperCase()
  const num = String((bankAccount as any).accountNumber || '')
  return `${code} - ${maskLast4(num)}`
}

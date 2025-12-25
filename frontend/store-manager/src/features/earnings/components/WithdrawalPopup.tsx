// components/WithdrawalPopup.tsx
'use client'

import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  formatIDR,
  Label,
  RadioGroup,
  RadioGroupItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Input,
} from '@setia/ui'
import { InfoIcon } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useEarningsState } from '../hooks/useEarningsState'
import { getBankLabel } from '../utils'

import {
  useCreateWithdrawalMutation,
  useRedeemWithdrawalMutation,
  useResendWithdrawalOtpMutation,
} from '@/queries/generated/graphql'
import { useApolloClient } from '@apollo/client'
import { usePayments } from '../hooks/usePayments'

type Step = 'confirm' | 'otp'

export const WithdrawalPopup = () => {
  const {
    withdrawalPopupVisible,
    setWithdrawalPopupVisible,
    balance,
    withdrawalType,
    setWithdrawalType,
    instantWithdrawalFee,
    setWithdrawalSuccessPopupVisible,
    bankAccount,
    setWithdrawnBalance,
  } = useEarningsState()

  const { getBalance, getAllPaymentWithdrawals } = usePayments()

  const [step, setStep] = useState<Step>('confirm')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [attemptId, setAttemptId] = useState<string | null>(null)
  const [resend, { loading: resending }] = useResendWithdrawalOtpMutation()
  const [cooldown, setCooldown] = useState(60)
  const [attemptCount, setAttemptCount] = useState(0)
  const client = useApolloClient()

  useEffect(() => {
    if (!cooldown) return
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000)
    return () => clearInterval(t)
  }, [cooldown])

  const handleResend = async () => {
    if (!attemptId || resending || cooldown > 0) return
    setError(null)
    try {
      await resend({
        variables: { input: { id: attemptId, deliveryMethod: 'email' } },
      })
      setCooldown(60) // 30s cooldown
    } catch (e: any) {
      setError(e?.message || 'Failed to resend code. Try again shortly.')
    }
  }

  const [createWithdrawal, { loading: creating }] =
    useCreateWithdrawalMutation()
  const [redeemWithdrawal, { loading: redeeming }] =
    useRedeemWithdrawalMutation()

  const bankLabel = getBankLabel(bankAccount)

  const fee = withdrawalType === 'instant' ? instantWithdrawalFee : 0
  const payoutAmount = useMemo(() => Math.max(0, balance - fee), [balance, fee])

  // Reset dialog when it opens/closes
  useEffect(() => {
    if (!withdrawalPopupVisible) {
      setStep('confirm')
      setOtp('')
      setAttemptId(null)
      setError(null)
      setCooldown(60)
      setAttemptCount(0)
    }
  }, [withdrawalPopupVisible])

  const handleStartWithdrawal = async () => {
    if (!bankAccount?.ID) {
      setError('Please add a destination bank account first.')
      return
    }
    if (payoutAmount < 10000) {
      setError('Minimum withdrawal amount is IDR 10,000')
      return
    }
    setError(null)
    try {
      const { data } = await createWithdrawal({
        variables: {
          input: {
            status: 'PENDING', // backend will move it along
            bankAccountID: bankAccount.ID,
          },
        },
      })
      const id = data?.createWithdrawal?.id
      if (!id) throw new Error('Failed to start withdrawal.')
      setAttemptId(id)
      setStep('otp')
      // NOTE: OTP is sent via email. For staging, your API may also return it.
      // const debugOtp = data?.createWithdrawal?.otp
    } catch (e: any) {
      setError(e?.message || 'Failed to start withdrawal.')
    }
  }

  const handleRedeem = async () => {
    setError(null)
    if (!attemptId) {
      setError('Missing withdrawal attempt.')
      return
    }
    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter a valid 6-digit code.')
      return
    }
    if (attemptCount >= 3) {
      setError('Too many attempts. Please request a new payout')
      return
    }

    setAttemptCount((c) => c + 1)
    try {
      await redeemWithdrawal({
        variables: {
          input: {
            id: attemptId,
            otp: Number(otp.trim()),
          },
        },
      })
      // ✅ Success — show confetti modal & close this dialog

      setWithdrawalSuccessPopupVisible(true)
      setWithdrawalPopupVisible(false)
      setWithdrawnBalance(payoutAmount)

      await getBalance()
      await getAllPaymentWithdrawals()
    } catch (e: any) {
      setError('Invalid or expired OTP. Please try again.')
    }
  }

  const close = () => setWithdrawalPopupVisible(false)

  return (
    <Dialog
      open={withdrawalPopupVisible}
      onOpenChange={setWithdrawalPopupVisible}
    >
      <DialogContent className="max-w-[400px]">
        {step === 'confirm' ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl text-center">Pay Out</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-2 items-center justify-center">
              <p className="text-4xl text-primary-300 font-bold">
                {formatIDR(payoutAmount)}
              </p>
              <p className="text-gray-500">To be deposited into {bankLabel}</p>
              {fee > 0 && (
                <p className="text-xs text-gray-500">
                  Includes instant fee {formatIDR(fee)}
                </p>
              )}
            </div>

            <div>
              <p className="text-gray-500 mb-2">Type</p>
              <RadioGroup
                value={withdrawalType}
                onValueChange={setWithdrawalType}
                className="flex flex-col gap-1"
              >
                <div className="flex flex-row items-center justify-between">
                  <div className="flex flex-row gap-1 items-center">
                    <RadioGroupItem value="regular" id="regular" />
                    <Label htmlFor="regular" className="text-base">
                      Regular
                    </Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <InfoIcon className="w-4 h-4 text-white fill-gray-500" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            Disbursement will take one working day to process
                            (weekdays only)
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <p className="font-semibold">Free</p>
                </div>
                <div className="flex flex-row items-center justify-between">
                  <div className="flex flex-row gap-1 items-center">
                    <RadioGroupItem value="instant" id="instant" />
                    <Label htmlFor="instant" className="text-base">
                      Instant
                    </Label>
                  </div>
                  <p className="font-semibold">
                    Fee {formatIDR(instantWithdrawalFee)}
                  </p>
                </div>
              </RadioGroup>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex flex-row gap-2 mt-4">
              <Button
                variant="outline"
                className="w-full rounded-full bg-neutral-200 border-0"
                size="lg"
                onClick={close}
                disabled={creating}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="w-full rounded-full"
                size="lg"
                onClick={handleStartWithdrawal}
                disabled={
                  creating || !bankAccount?.accountHolder || payoutAmount === 0
                }
              >
                {creating ? 'Processing…' : 'Pay Out'}
              </Button>
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl text-center">
                Enter OTP
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <p className="text-center text-gray-600">
                We’ve sent a 6-digit code to your email. Enter it below to
                confirm your payout of{' '}
                <span className="font-semibold">{formatIDR(payoutAmount)}</span>
                .
              </p>

              <div className="space-y-2">
                <Label>One-Time Password</Label>
                <Input
                  inputMode="numeric"
                  maxLength={6}
                  width="full"
                  placeholder="••••••"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/[^\d]/g, '').slice(0, 6))
                  }
                  className="text-center tracking-widest text-lg"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Didn’t get the code?
                </span>
                <Button
                  variant="link"
                  className="px-0 h-auto text-sm"
                  onClick={handleResend}
                  disabled={resending || cooldown > 0}
                >
                  {resending
                    ? 'Sending…'
                    : cooldown
                    ? `Resend in ${cooldown}s`
                    : 'Resend code'}
                </Button>
              </div>
            </div>

            {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

            <div className="flex flex-row gap-2 mt-4">
              <Button
                variant="outline"
                className="w-full rounded-full bg-neutral-200 border-0"
                size="lg"
                onClick={close}
                disabled={redeeming}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="w-full rounded-full"
                size="lg"
                onClick={handleRedeem}
                disabled={redeeming || otp.length !== 6}
              >
                {redeeming ? 'Verifying…' : 'Confirm'}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

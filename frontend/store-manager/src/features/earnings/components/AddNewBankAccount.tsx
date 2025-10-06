// components/AddBankAccountDialog.tsx (diffed version)
'use client'

import * as React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  classNames,
} from '@setia/ui'
import { ChevronsUpDown, Check, Loader2 } from 'lucide-react'
import { useFlipApi } from '../hooks/useFlipApi'
import { useBankAccount } from '../hooks/useBankAccount'
import { useAuthState } from '@/state'

type Bank = { code: string; name: string }

type Initial = {
  ID?: string
  bankCode?: string
  bankName?: string
  accountNumber?: string
  accountHolder?: string
}

export default function AddBankAccountDialog({
  open,
  onOpenChange,
  initial,
  onSaved,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  initial?: Initial | null
  onSaved?: (result: {
    ID?: string
    bankCode: string
    bankName?: string
    accountNumber: string
    accountHolder?: string
  }) => void
}) {
  const [banks, setBanks] = React.useState<Bank[]>([])
  const [loadingBanks, setLoadingBanks] = React.useState(false)

  const [bank, setBank] = React.useState<Bank | null>(null)
  const [accNo, setAccNo] = React.useState('')
  const [accName, setAccName] = React.useState<string | null>(null)

  const [checking, setChecking] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [comboOpen, setComboOpen] = React.useState(false)

  // NEW: remember the last successfully verified "bank|account"
  const [lastCheckedKey, setLastCheckedKey] = React.useState<string | null>(
    null
  )
  const currentKey = (bank?.code || '') + '|' + accNo.replace(/\s+/g, '')

  const { getBanks, inquireAccount, cancel } = useFlipApi()
  const { createBankAccount, updateBankAccount } = useBankAccount()
  const { userID } = useAuthState()

  React.useEffect(() => {
    if (!open) return

    // reset + prefill
    setError(null)
    setChecking(false)
    setSaving(false)
    setLastCheckedKey(null)

    setLoadingBanks(true)
    getBanks()
      .then((list) => {
        setBanks(list)
        if (initial?.bankCode) {
          const found = list.find(
            (b) => b.code.toLowerCase() === initial.bankCode!.toLowerCase()
          )
          if (found) setBank(found)
        }
      })
      .catch(() => {
        const fallback = [
          { code: 'bca', name: 'Bank Central Asia (BCA)' },
          { code: 'bni', name: 'Bank Negara Indonesia (BNI)' },
          { code: 'bri', name: 'Bank Rakyat Indonesia (BRI)' },
          { code: 'mandiri', name: 'Bank Mandiri' },
        ]
        setBanks(fallback)
        if (initial?.bankCode) {
          const found = fallback.find(
            (b) => b.code.toLowerCase() === initial.bankCode!.toLowerCase()
          )
          if (found) setBank(found)
        }
      })
      .finally(() => setLoadingBanks(false))

    setAccNo(initial?.accountNumber ?? '')
    setAccName(initial?.accountHolder ?? null)

    // If we prefill with existing verified details, mark them as last checked
    if (initial?.bankCode && initial?.accountNumber && initial?.accountHolder) {
      setLastCheckedKey(
        initial.bankCode.toLowerCase() +
          '|' +
          initial.accountNumber.replace(/\s+/g, '')
      )
    } else {
      setLastCheckedKey(null)
    }
  }, [open, initial, getBanks])

  React.useEffect(() => {
    if (!open) cancel()
    return () => cancel()
  }, [open])

  // If bank changes after a check, require re-check
  const handleSelectBank = (b: Bank) => {
    setBank(b)
    // If bank changed away from the last-verified combo → clear verification
    if (
      accName &&
      lastCheckedKey &&
      currentKey.toLowerCase() !== lastCheckedKey.toLowerCase()
    ) {
      setAccName(null)
    }
    setError(null)
  }

  // If account number changes after a check, require re-check
  const handleAccNoChange = (val: string) => {
    setAccNo(val)
    if (
      accName &&
      lastCheckedKey &&
      (bank?.code
        ? bank!.code + '|' + val.replace(/\s+/g, '')
        : ''
      ).toLowerCase() !== lastCheckedKey.toLowerCase()
    ) {
      setAccName(null)
    }
    setError(null)
  }

  const canCheck =
    !!bank && accNo.replace(/\D/g, '').length >= 6 && !checking && !saving

  // Only allow Save if:
  // 1) We have a verified name, and
  // 2) The current bank+account pair equals the last checked pair
  const canSave =
    !!bank &&
    !!accName &&
    !checking &&
    !saving &&
    !!lastCheckedKey &&
    currentKey.toLowerCase() === lastCheckedKey.toLowerCase()

  const handleCheck = async () => {
    if (!canCheck || !bank) return
    setChecking(true)
    setError(null)
    setAccName(null)
    try {
      const cleanAcc = accNo.replace(/\s+/g, '')
      const json = await inquireAccount(
        {
          bank_code: bank.code,
          account_number: cleanAcc,
          inquiry_key: crypto.randomUUID(),
        },
        { intervalMs: 1500, maxTries: 30 }
      )

      const status = (json.status || '').toUpperCase()
      const displayName = json.account_name || json.account_holder || '-'

      if (status === 'SUCCESS' || status === 'MATCH') {
        setAccName(displayName)
        setLastCheckedKey((bank.code + '|' + cleanAcc).toLowerCase()) // ✅ remember what we checked
      } else if (status === 'PENDING') {
        setError('Inquiry is pending. Please wait a moment…')
      } else if (status === 'INVALID_ACCOUNT_NUMBER') {
        setError(json.message || 'Account number is incorrect')
      } else if (
        status === 'FAILED' ||
        status === 'BLACK_LISTED' ||
        status === 'SUSPECTED_ACCOUNT' ||
        status === 'CLOSED' ||
        status === 'TIMEOUT'
      ) {
        setError('Account not found or unsupported. Status: ' + json.status)
      } else {
        setError(json.message || 'Unexpected response.')
      }
    } catch (e: any) {
      if (e?.name !== 'AbortError')
        setError(e?.message || 'Something went wrong.')
    } finally {
      setChecking(false)
    }
  }

  const handleSave = async () => {
    if (!canSave || !bank || !userID) return
    setSaving(true)
    setError(null)
    try {
      const cleanAcc = accNo.replace(/\s+/g, '')
      const payload = {
        bankCode: bank.code,
        accountNumber: cleanAcc,
        accountHolder: accName, // optional if you store it
      }
      if (initial?.ID) {
        await updateBankAccount({ id: initial.ID, ...payload })
      } else {
        await createBankAccount(payload)
      }

      onSaved?.({
        ID: initial?.ID,
        bankCode: bank.code,
        bankName: bank.name,
        accountNumber: cleanAcc,
        accountHolder: accName ?? undefined,
      })

      onOpenChange(false)
      reset()
    } catch (e: any) {
      setError(e?.message || 'Failed to save bank account')
    } finally {
      setSaving(false)
    }
  }

  const reset = () => {
    setBank(null)
    setAccNo('')
    setAccName(null)
    setError(null)
    setLastCheckedKey(null)
  }

  const handleClose = () => {
    cancel()
    onOpenChange(false)
    reset()
  }

  const title = initial?.ID ? 'Edit Bank Account' : 'Add Bank Account'

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v)
        if (!v) reset()
      }}
    >
      <DialogContent className="sm:max-w-[460px] p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-xl">{title}</DialogTitle>
        </DialogHeader>

        <div className="px-6 py-4 space-y-4">
          {/* Bank */}
          <div className="space-y-2">
            <Label>Bank</Label>
            <Popover open={comboOpen} onOpenChange={setComboOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between"
                >
                  {bank
                    ? bank.name
                    : loadingBanks
                    ? 'Loading banks...'
                    : 'Select bank'}
                  <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0 w-[360px]">
                <Command shouldFilter>
                  <CommandInput placeholder="Search bank..." />
                  <CommandList>
                    <CommandEmpty>No bank found.</CommandEmpty>
                    <CommandGroup>
                      {banks.map((b) => (
                        <CommandItem
                          key={b.code}
                          onSelect={() => {
                            handleSelectBank(b) // ✅ recheck rule
                            setComboOpen(false)
                          }}
                        >
                          <Check
                            className={classNames(
                              'mr-2 h-4 w-4',
                              bank?.code === b.code
                                ? 'opacity-100'
                                : 'opacity-0'
                            )}
                          />
                          {b.name}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Account Number + status icon */}
          <div className="space-y-2">
            <Label>Account Number</Label>
            <div className="relative">
              <Input
                inputMode="numeric"
                placeholder="Input account number"
                width="full"
                value={accNo}
                onChange={(e) => handleAccNoChange(e.target.value)} // ✅ recheck rule
                className="pr-10"
              />
              <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                {checking ? (
                  <Loader2 className="h-5 w-5 animate-spin text-emerald-700" />
                ) : accName &&
                  lastCheckedKey &&
                  currentKey.toLowerCase() === lastCheckedKey.toLowerCase() ? (
                  <Check className="h-5 w-5 text-emerald-700" />
                ) : null}
              </div>
            </div>
          </div>

          {/* Account Name (result) */}
          <div className="space-y-1">
            <Label>Account Name</Label>
            <div className="text-sm text-muted-foreground min-h-5">
              {accName ?? '-'}
            </div>
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}
        </div>

        <DialogFooter className="px-6 pb-6 gap-2">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={checking || saving}
          >
            Cancel
          </Button>

          {accName ? (
            <Button variant="primary" onClick={handleSave} disabled={!canSave}>
              {saving ? 'Saving...' : initial?.ID ? 'Save Changes' : 'Save'}
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleCheck}
              disabled={!canCheck}
            >
              {checking ? 'Checking...' : 'Check'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

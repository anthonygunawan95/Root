// src/hooks/useFlipApi.ts
import { useAuthState } from '@/state'
import { useMemo, useRef, useState } from 'react'

export type Bank = { code: string; name: string }

export type AccountInquiryPayload = {
  bank_code: string
  account_number: string
  inquiry_key?: string
}

export type AccountInquiryResponse = {
  status?: string
  account_name?: string
  account_holder?: string
  message?: string
  inquiry_key?: string
  bank_code?: string
  account_number?: string
  is_virtual_account?: boolean
  [k: string]: any
}

const BACKEND_URL =
  (import.meta.env?.VITE_BACKEND_URL as string | undefined)?.replace(
    /\/+$/,
    ''
  ) || ''

type PollOpts = { intervalMs?: number; maxTries?: number }

const TERMINAL = new Set([
  'SUCCESS',
  'MATCH',
  'INVALID_ACCOUNT_NUMBER',
  'FAILED',
  'BLACK_LISTED',
  'SUSPECTED_ACCOUNT',
  'CLOSED',
])

export function useFlipApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const pollCancelRef = useRef(false) // 👈 new
  const { userID } = useAuthState()

  const cancelOngoing = () => {
    abortRef.current?.abort()
    abortRef.current = null
    pollCancelRef.current = true // 👈 cancel any active polling
  }

  const getBanks = useMemo(
    () =>
      async (opts?: { code?: string }): Promise<Bank[]> => {
        cancelOngoing()
        setLoading(true)
        setError(null)
        const ac = new AbortController()
        abortRef.current = ac

        const q = opts?.code ? `?code=${encodeURIComponent(opts.code)}` : ''
        const url = `${BACKEND_URL}/api/banks-list${q}`

        try {
          const res = await fetch(url, {
            method: 'GET',
            headers: { Accept: 'application/json' },
            signal: ac.signal,
          })
          if (!res.ok) {
            const text = await res.text()
            throw new Error(text || `HTTP ${res.status}`)
          }
          const data = await res.json()
          const raw = Array.isArray(data) ? data : data?.data
          const mapped: Bank[] = (raw || []).map((b: any) => ({
            code: String(b?.code ?? b?.bank_code ?? '').toLowerCase(),
            name: String(b?.name ?? b?.bank_name ?? ''),
          }))
          return mapped
        } catch (e: any) {
          if (e?.name === 'AbortError') return []
          setError(e?.message || 'Failed to fetch banks')
          return []
        } finally {
          setLoading(false)
        }
      },
    []
  )

  // Poll status by inquiry_key (cancellable)
  const pollInquiryStatus = async (
    key: string,
    { intervalMs = 1500, maxTries = 30 }: PollOpts = {}
  ): Promise<AccountInquiryResponse> => {
    pollCancelRef.current = false
    let tries = 0
    // eslint-disable-next-line no-constant-condition
    while (true) {
      if (pollCancelRef.current) {
        const err: any = new Error('Polling aborted')
        err.name = 'AbortError'
        throw err
      }

      tries++
      const r = await fetch(
        `${BACKEND_URL}/api/account-inquiry/status?key=${encodeURIComponent(
          key
        )}`,
        { cache: 'no-store' }
      )
      const j: AccountInquiryResponse = await r.json().catch(() => ({}))
      const s = (j.status || '').toUpperCase()

      if (TERMINAL.has(s)) return j
      if (tries >= maxTries) {
        return {
          ...j,
          status: s || 'TIMEOUT',
          message: j.message || 'Timed out waiting for verification',
        }
      }

      await new Promise((res) => setTimeout(res, intervalMs))
    }
  }

  const inquireAccount = useMemo(
    () =>
      async (
        payload: AccountInquiryPayload,
        pollOpts?: PollOpts
      ): Promise<AccountInquiryResponse> => {
        cancelOngoing() // cancels any prior run + resets poll flag
        setLoading(true)
        setError(null)
        const ac = new AbortController()
        abortRef.current = ac

        try {
          const res = await fetch(`${BACKEND_URL}/api/account-inquiry`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({ ...payload, userID }),
            signal: ac.signal,
          })
          const first: AccountInquiryResponse = await res
            .json()
            .catch(() => ({}))
          if (!res.ok) {
            const msg = first?.message || first?.error || `HTTP ${res.status}`
            throw new Error(msg)
          }

          const status = (first.status || '').toUpperCase()
          if (status && status !== 'PENDING') return first

          const key = first.inquiry_key
          if (!key) return first

          const finalRes = await pollInquiryStatus(key, pollOpts)
          return finalRes
        } catch (e: any) {
          if (e?.name !== 'AbortError') setError(e?.message || 'Inquiry failed')
          throw e
        } finally {
          setLoading(false)
        }
      },
    [userID]
  )

  return {
    loading,
    error,
    getBanks,
    inquireAccount,
    cancel: cancelOngoing, // call this to stop both the initial request and any polling
  }
}

import { atom, useAtom } from 'jotai'
import { useEffect } from 'react'

const clerkVerifiedProvidersAtom = atom<string | null>(null)

export const useClerkState = () => {
  const [state, setState] = useAtom(clerkVerifiedProvidersAtom)

  useEffect(() => {
    const stored = sessionStorage.getItem('clerk:verified_providers')
    if (stored !== null) {
      setState(stored)
    }
  }, [])

  useEffect(() => {
    if (state !== null) {
      sessionStorage.setItem(
        'clerk:verified_providers',
        state
      )
    }
  }, [state])

  return {
    clerkVerifiedProvidersState: state,
    setClerkVerifiedProvidersState: setState,
  }
}
/**
 * For demo only
 * TODO: Remove this if already get access token from backend
 */
import { atom, useAtom } from 'jotai'

import { atomWithStorage, createJSONStorage } from 'jotai/utils';

const googleAccessTokenStorage = createJSONStorage<string | null>(() => sessionStorage);
// This is safer than the default localStorage
const _googleAccessToken = atomWithStorage<string | null>('gAcTok', null, googleAccessTokenStorage);

export const useGoogleState = () => {
  const [googleAccessToken, setGoogleAccessToken] = useAtom(_googleAccessToken)

  return {
    googleAccessToken,
    setGoogleAccessToken,
  }
}
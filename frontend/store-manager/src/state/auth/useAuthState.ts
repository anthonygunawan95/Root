import { atom, useAtom } from 'jotai'

// is authenticated
const _isAuthenticatedAtom = atom(false)

// user id
const _userIDAtom = atom<string | null>(null)

// access token
const _accessTokenAtom = atom<string | null>(null)

const _firstNameAtom = atom<string | null>(null)

export const useAuthState = () => {
  // is authenticated
  const [isAuthenticated, setIsAuthenticated] = useAtom(_isAuthenticatedAtom)

  // user id
  const [userID, setUserID] = useAtom(_userIDAtom)

  // access token
  const [accessToken, setAccessToken] = useAtom(_accessTokenAtom)

  // first name
  const [firstName, setFirstName] = useAtom(_firstNameAtom)

  return {
    // is authenticated
    isAuthenticated,
    setIsAuthenticated,

    // user id
    userID,
    setUserID,

    // access token
    accessToken,
    setAccessToken,

    // first name
    firstName,
    setFirstName,
  }
}

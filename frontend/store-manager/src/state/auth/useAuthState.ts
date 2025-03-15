import { atom, useAtom } from "jotai";

// is authenticated
const _isAuthenticatedAtom = atom(false);

// user id
const _userIDAtom = atom<string | null>(null);

export const useAuthState = () => {
  // is authenticated
  const [isAuthenticated, setIsAuthenticated] = useAtom(_isAuthenticatedAtom);

  // user id
  const [userID, setUserID] = useAtom(_userIDAtom);

  return {
    // is authenticated
    isAuthenticated,
    setIsAuthenticated,

    // user id
    userID,
    setUserID,
  };
};

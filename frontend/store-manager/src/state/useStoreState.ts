import { atom, useAtom } from 'jotai'

const _avatarAtom = atom<string | null>(null)

const _storeNameAtom = atom<string | null>(null)

export const useStoreState = () => {
  const [avatar, setAvatar] = useAtom(_avatarAtom)
  const [storeName, setStoreName] = useAtom(_storeNameAtom)

  return {
    avatar,
    setAvatar,
    storeName,
    setStoreName,
  }
}

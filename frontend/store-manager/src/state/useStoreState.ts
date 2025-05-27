import { ProductType } from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'

const _avatarAtom = atom<string | null>(null)

const _storeNameAtom = atom<string | null>(null)

// Only some types are relevant for "exist" checks
type TrackableProductType =
  | ProductType.Calendar
  | ProductType.Qa
  | ProductType.Tips

type ExistState = Record<TrackableProductType, boolean>

const _existStateAtom = atom<ExistState>({
  [ProductType.Calendar]: false,
  [ProductType.Qa]: false,
  [ProductType.Tips]: false,
})

export const useStoreState = () => {
  const [avatar, setAvatar] = useAtom(_avatarAtom)
  const [storeName, setStoreName] = useAtom(_storeNameAtom)
  const [existState, setExistState] = useAtom(_existStateAtom)

  return {
    avatar,
    setAvatar,
    storeName,
    setStoreName,
    existState,
    setExistState,
  }
}

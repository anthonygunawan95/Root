import { QuestionStatus } from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'

// is authenticated
const _selectedStatusAtom = atom<string>(QuestionStatus.Pending)

export const useQuestionState = () => {
  const [selectedStatus, setSelectedStatus] = useAtom(_selectedStatusAtom)

  return {
    selectedStatus,
    setSelectedStatus,
  }
}

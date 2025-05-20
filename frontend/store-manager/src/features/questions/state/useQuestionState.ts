import { QuestionStatus } from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'

const _selectedStatusAtom = atom<string>(QuestionStatus.Pending)

const _highlightedQuestionCountAtom = atom<number>(0)

export const useQuestionState = () => {
  const [selectedStatus, setSelectedStatus] = useAtom(_selectedStatusAtom)

  const [highlightedQuestionCount, setHighlightedQuestionCount] = useAtom(
    _highlightedQuestionCountAtom
  )

  return {
    selectedStatus,
    setSelectedStatus,

    highlightedQuestionCount,
    setHighlightedQuestionCount,
  }
}

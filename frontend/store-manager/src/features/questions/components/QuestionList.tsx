import PageHeading from '@/components/PageHeading'
import { QUESTION_STATUS_FILTERS } from '../constants'
import { useMemo, useState } from 'react'
import { Question, QuestionStatus } from '@/queries/generated/graphql'
import { questionColumns } from './QuestionColumn'
import { DataTable } from '@setia/ui'
import StatusFilter from '@/components/StatusFilter'
import { useQuestionState } from '../state/useQuestionState'
import { useAuthState } from '@/state'

type Props = {
  questions: Question[]
}
export default function QuestionList({ questions }: Props) {
  const { selectedStatus, setSelectedStatus } = useQuestionState()
  const { firstName } = useAuthState()

  const filteredData = useMemo(() => {
    return questions.filter((q) => {
      return q.status === selectedStatus
    })
  }, [questions, selectedStatus])

  const columnVisibility = useMemo(() => {
    const status = selectedStatus.toUpperCase()
    return {
      reasonRejected: status === QuestionStatus.Rejected,
      timeRemaining: status === QuestionStatus.Pending,
      newActions: status === QuestionStatus.Pending,
      repliedActions: status === QuestionStatus.Answered,
    }
  }, [selectedStatus])

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="inline-flex flex-col justify-start items-start gap-1.5">
          <div className="justify-start text-zinc-800 text-xl font-semibold leading-9">
            Hey {firstName},
          </div>
          <div className="self-stretch justify-center text-zinc-800 text-4xl font-semibold leading-10">
            Let’s turn questions into real connection
          </div>
        </div>

        <StatusFilter<Question>
          statuses={QUESTION_STATUS_FILTERS}
          selectedStatus={selectedStatus}
          handleStatusChange={setSelectedStatus}
          data={questions}
          withCount
        />

        <DataTable
          data={filteredData}
          columns={questionColumns}
          columnVisibility={columnVisibility}
          loading={false}
        />
      </div>
    </div>
  )
}

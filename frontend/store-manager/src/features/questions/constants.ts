import { z } from 'zod'

export const QUESTION_STATUS = {
  PENDING: 'New',
  ANSWERED: 'Replied',
  REJECTED: 'Rejected',
  EXPIRED: 'Expired',
}

export const MAX_HIGHLIGHTED_QUESTIONS = 5

export const QUESTION_STATUS_FILTERS = Object.keys(QUESTION_STATUS).map(
  (status) => ({
    label: QUESTION_STATUS[status as keyof typeof QUESTION_STATUS],
    value: status,
  })
)

export const answerFormSchema = z.object({
  questionID: z.string(),
  answerText: z.string().trim().min(1, 'Required'),
})

export const REJECT_REASONS = [
  'Personal Boundaries',
  'Privacy Concern',
  'Irrelevance',
  'Lack of Time / Too Many Questions',
  'Controversial or Sensitive Topics',
  'Negative or Hostile Tone',
  'Inappropriate or Offensive Content',
  'Legal or Professional Restriction',
  'Social Media Policies',
].map((reason) => ({ label: reason, value: reason }))

export const rejectQuestionFormSchema = z.object({
  questionID: z.string(),
  reasonRejected: z.string().trim().min(1, 'Required'),
})

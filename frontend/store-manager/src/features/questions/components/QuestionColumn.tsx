import { ColumnDef } from '@tanstack/react-table'
import { Question } from '@/queries/generated/graphql'
import {
  format,
  formatDistance,
  formatDistanceStrict,
  formatDistanceToNowStrict,
} from 'date-fns'
import { Eye, EyeIcon, Info, Pin, ReplyIcon, XIcon } from 'lucide-react'
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@setia/ui'
import RejectQuestionDialog from './RejectQuestionDialog'
import ReplyQuestionDialog from './ReplyQuestionDialog'
import HighlightButton from './HighlightButton'

export const questionColumns: ColumnDef<Question>[] = [
  {
    accessorKey: 'questionText',
    header: 'Question',
    minSize: 300,
    cell: ({ row }) => row.original.questionText,
  },
  {
    accessorKey: 'userEmail',
    header: 'Requester',
    size: 240,
    cell: ({ row }) => row.original.userEmail,
  },
  {
    accessorKey: 'reasonRejected',
    header: 'Reason for rejection',
    cell: ({ row }) => row.original.reasonRejected,
  },
  {
    accessorKey: 'createdAt',
    header: 'Date Requested',
    enableSorting: true,
    size: 160,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span>{format(new Date(row.original.createdAt), 'PP')}</span>
        <span className="text-gray-500">
          {format(new Date(row.original.createdAt), 'HH:mm')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'timeRemaining',
    header: ({ column }) => (
      <div className="flex items-center gap-1">
        <p className="whitespace-nowrap">Time Remaining</p>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-gray-500" />
            </TooltipTrigger>
            <TooltipContent className="max-w-80 bg-zinc-800 p-3">
              <div className="self-stretch rounded-lg flex flex-col justify-start items-start">
                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                  <div className="self-stretch justify-start text-white text-xs font-semibold leading-tight">
                    Remaining time for respond
                  </div>
                  <div className="self-stretch justify-start text-white text-xs font-normal leading-tight">
                    If unanswered within 2×24 hours, the request will
                    automatically expire and the fan’s payment will be
                    automatically refunded by the system.
                  </div>
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    ),
    cell: ({ row }) => {
      const createdDate = new Date(row.original.createdAt)
      const expiryDate = new Date(createdDate.getTime() + 48 * 60 * 60 * 1000) // 48 hours after creation
      const now = new Date()
      return (
        <div className="mix-blend-multiply inline-flex justify-start items-start">
          <div className="px-2 py-0.5 bg-red-100 rounded-2xl flex justify-center items-center">
            <div className="text-center justify-start text-red-800 text-xs font-medium leading-none">
              {formatDistanceStrict(expiryDate, now)}
            </div>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'newActions',
    header: '',
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2 justify-end">
          {/* Reply */}
          <ReplyQuestionDialog
            triggerComponent={
              <Button
                variant="ghost"
                className="border-0 text-primary font-bold"
              >
                <ReplyIcon className="h-4 w-4 mr-2" />
                REPLY
              </Button>
            }
            questionData={row.original}
          />

          {/* Reject (e.g., delete) */}
          <RejectQuestionDialog
            triggerComponent={
              <Button variant="ghost" className="border-0 text-primary">
                <XIcon className="h-4 w-4" />
              </Button>
            }
            questionData={row.original}
          />
        </div>
      )
    },
  },
  {
    accessorKey: 'repliedActions',
    header: '',
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2 justify-end">
          <HighlightButton question={row.original} />

          <ReplyQuestionDialog
            triggerComponent={
              <Button variant="ghost" className="border-0 text-primary">
                <Eye className="h-4 w-4" />
              </Button>
            }
            questionData={row.original}
            readOnly
          />
        </div>
      )
    },
  },
]

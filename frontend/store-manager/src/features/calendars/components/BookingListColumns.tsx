import {
  Calendar_Bookings,
  FundraisingCampaignQueryFragment,
  FundraisingStatus,
} from '@/queries/generated/graphql'
import { ColumnDef } from '@tanstack/react-table'
import SortableHeader from '@/components/SortableHeader'
import { Link } from 'react-router-dom'
import { Badge, Button } from '@setia/ui'
import { Check, EyeIcon, PencilIcon, Trash2Icon, X } from 'lucide-react'
import { format, formatDistanceStrict } from 'date-fns'
import {
  calculatePercentage,
  formatThousandSeparator,
  withTimestamp,
} from '@/utils/function'
import RejectBookingDialog from './RejectBookingDialog'
import { BookingStatus } from '../constants'
import ApproveButton from './ApproveButton'

export const bookingsColumn: ColumnDef<Calendar_Bookings>[] = [
  {
    accessorKey: 'userEmail',
    header: 'Email',
  },
  {
    accessorKey: 'start',
    size: 100,
    header: ({ column }) => <SortableHeader column={column} label="Date" />,
    cell: ({ row }) => (
      <span>{format(new Date(row.original.start), 'PP')}</span>
    ),
    sortingFn: (rowA, rowB) => {
      const a = new Date(rowA.original.start).getTime()
      const b = new Date(rowB.original.start).getTime()
      return a - b
    },
  },
  {
    accessorKey: 'start',
    size: 100,
    header: 'Time',
    cell: ({ row }) => (
      <span>{format(new Date(row.original.start), 'HH:mm')}</span>
    ),
  },
  {
    accessorKey: 'duration',
    size: 100,
    header: 'Duration',
    cell: ({ row }) => (
      <span>
        {formatDistanceStrict(
          new Date(row.original.start),
          new Date(row.original.end)
        )}
      </span>
    ),
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => {
      if (row.original.status === BookingStatus.pending) {
        return (
          <div className="flex gap-2 justify-end">
            <ApproveButton bookingID={row.original.ID} type="booking" />
            <RejectBookingDialog
              bookingID={row.original.ID}
              triggerComponent={
                <Button
                  variant="ghost"
                  className="border-0 text-green-700 font-bold"
                >
                  <X className="w-4 h-4 mr-1" />
                </Button>
              }
            />
          </div>
        )
      }

      if (row.original.status === BookingStatus.confirmed) {
        return (
          <div className="flex justify-center">
            <span className="text-green-700 font-bold">APPROVED</span>
          </div>
        )
      }

      if (row.original.status === BookingStatus.canceled) {
        return (
          <div className="flex justify-center">
            <span className="text-red-500 font-bold">
              {row.original.reasonRejected}
            </span>
          </div>
        )
      }
    },
  },
]

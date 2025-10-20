import { EventContentArg } from '@fullcalendar/core'
import { differenceInMinutes, format } from 'date-fns'
import { Button, Popover, PopoverContent, PopoverTrigger } from '@setia/ui'
import { BookingStatus } from '../constants'
import ApproveButton from './ApproveButton'
import RejectBookingDialog from './RejectBookingDialog'

export default function EventContent(eventContent: EventContentArg) {
  const {
    event: {
      end,
      start,
      title,
      id,
      extendedProps: { eventTitle, status },
    },
  } = eventContent

  function formatDurationHM(start: Date | null, end: Date | null): string {
    if (!start || !end) return ''
    const totalMinutes = differenceInMinutes(end, start)
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    const hourStr = hours > 0 ? `${hours}h` : ''
    const minuteStr = minutes > 0 ? `${minutes}m` : ''
    return [hourStr, minuteStr].filter(Boolean).join(' ')
  }

  const getEventBgColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100'
      case 'pending':
        return 'bg-white'
      case 'canceled':
        return 'bg-gray-100'
      default:
        return 'bg-white'
    }
  }

  return (
    <Popover>
      <PopoverTrigger className="w-full" asChild>
        <div
          className={`${getEventBgColor(
            status
          )} relative cursor-pointer w-full h-full rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-400 inline-flex flex-col justify-center items-start gap-1`}
        >
          <span className="px-2 font-bold truncate text-zinc-800">
            {eventTitle}
          </span>
          <div className="self-stretch px-2 inline-flex justify-center items-center gap-1">
            <div
              className={`flex-1 justify-start ${
                status === BookingStatus.canceled
                  ? 'text-slate-400'
                  : 'text-zinc-800'
              } text-xs font-bold leading-tight truncate`}
            >
              {eventContent.event.title}
            </div>
            <div
              className={`justify-start ${
                status === BookingStatus.canceled
                  ? 'text-slate-400'
                  : 'text-gray-500'
              } text-xs font-normal leading-tight`}
            >
              {formatDurationHM(start, end)}
            </div>
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent
        side="top" // default preferred side
        align="center" // align to center of trigger
        sideOffset={8} // spacing between trigger and popover
        collisionPadding={16} // auto-flip if not enough space
        className="p-4 bg-white max-w-[260px]"
      >
        <div className="bg-white outline-zinc-100 inline-flex flex-col justify-start items-start gap-6 w-full">
          <div className="self-stretch inline-flex justify-between items-center">
            <div className="justify-start text-zinc-800 text-base font-bold leading-relaxed">
              Booking Request
            </div>
            <div className="w-5 h-5 relative" />
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-3">
            <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
              <div className="self-stretch inline-flex justify-start items-center gap-1">
                <div className="justify-start text-gray-500 text-xs font-normal leading-tight">
                  Session Title
                </div>
              </div>
              <div className="self-stretch justify-start text-zinc-800 text-sm font-bold leading-snug">
                {eventTitle}
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
              <div className="self-stretch inline-flex justify-start items-center gap-1">
                <div className="justify-start text-gray-500 text-xs font-normal leading-tight">
                  Session with
                </div>
              </div>
              <div className="self-stretch justify-start text-zinc-800 text-sm font-bold leading-snug">
                {title}
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
              <div className="self-stretch inline-flex justify-start items-center gap-1">
                <div className="justify-start text-gray-500 text-xs font-normal leading-tight">
                  Booking Time
                </div>
              </div>
              <div className="self-stretch justify-start text-zinc-800 text-sm font-bold leading-snug">
                {format(start || new Date(), 'HH:mm')} -{' '}
                {format(end || new Date(), 'HH:mm')}
              </div>
            </div>
          </div>
          {status === BookingStatus.pending && (
            <div className="self-stretch flex justify-start items-center gap-3 w-full">
              <RejectBookingDialog
                bookingID={id}
                triggerComponent={
                  <Button className="flex-1 h-10 px-5 py-2.5 bg-gray-200 rounded-[39px] flex justify-center items-center gap-1">
                    <div className="text-center justify-start text-zinc-800 text-sm font-semibold leading-normal">
                      REJECT
                    </div>
                  </Button>
                }
              />

              <ApproveButton bookingID={id} type="calendar" />
            </div>
          )}
          {status === BookingStatus.confirmed && (
            <div className="flex-1 h-10 px-5 py-2.5 bg-green-700 rounded-[39px] flex justify-center items-center gap-1">
              <div className="text-center justify-start text-white text-sm font-semibold leading-normal">
                APPROVED
              </div>
            </div>
          )}
          {status === BookingStatus.canceled && (
            <div className="flex-1 h-10 px-5 py-2.5 bg-gray-200 rounded-[39px] flex justify-center items-center gap-1">
              <div className="text-center justify-start text-zinc-800 text-sm font-semibold leading-normal">
                REJECTED
              </div>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

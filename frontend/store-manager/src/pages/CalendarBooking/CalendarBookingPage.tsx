import PageHeading from '@/components/PageHeading'
import StatusFilter from '@/components/StatusFilter'
import { useAuthState } from '@/state'
import '@/full-calendar.css'
import { useState } from 'react'
import CalendarView from '@/features/calendars/components/CalendarView'
import { useCalendarBookings } from '@/features/calendars/hooks/useCalendarBookings'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import BookingListView from '@/features/calendars/components/BookingListView'
import { Button } from '@setia/ui'
import { useUpdateBookingStatus } from '@/features/calendars/hooks/useUpdateBookingStatus'

export default function CalendarBookingPage() {
  const { firstName } = useAuthState()
  const [selectedView, setSelectedView] = useState('booking')
  const { bookings, bookingsLoading, bookingsError } = useCalendarBookings()
  const { approveAllBookings } = useUpdateBookingStatus({
    bookingsData: bookings,
  })

  if (bookingsLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-white">
        <LoadingSpinner className="h-10 w-10" />
      </div>
    )
  }

  if (bookingsError) {
    return <div className="text-red-500">Error: {bookingsError.message}</div>
  }

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <PageHeading
          title={`Hey ${firstName},`}
          subtitle="Don't miss out on hanging out with your supporters!"
        />

        <div className="flex items-center justify-between">
          <StatusFilter
            statuses={[
              { label: 'Booking Request', value: 'booking' },
              { label: 'Calendar', value: 'calendar' },
            ]}
            selectedStatus={selectedView}
            handleStatusChange={setSelectedView}
          />

          <Button
            className="px-5 py-2.5 bg-gray-200 rounded-[39px] inline-flex justify-center items-center gap-1"
            onClick={approveAllBookings}
          >
            <div className="text-center justify-start text-zinc-800 text-sm font-semibold leading-normal">
              APPROVE ALL
            </div>
          </Button>
        </div>

        {selectedView === 'calendar' && <CalendarView bookings={bookings} />}
        {selectedView === 'booking' && <BookingListView bookings={bookings} />}
      </div>
    </div>
  )
}

import {
  Calendar_Bookings,
  CalendarBookingFragment,
} from '@/queries/generated/graphql'
import { DataTable } from '@setia/ui'
import { bookingsColumn } from './BookingListColumns'

type Props = {
  bookings: CalendarBookingFragment[]
}

export default function BookingListView({ bookings }: Props) {
  return <DataTable data={bookings} columns={bookingsColumn} loading={false} />
}

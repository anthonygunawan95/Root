import {
  CalendarBookingFragment,
  useUpdateCalendarBookingStatusMutation,
} from '@/queries/generated/graphql'
import { useApolloClient } from '@apollo/client'
import { toast } from '@setia/ui'
import { BookingStatus } from '../constants'

export const useUpdateBookingStatus = ({
  bookingID,
  bookingsData,
}: {
  bookingID?: string
  bookingsData?: CalendarBookingFragment[]
}) => {
  const [updateBookingStatus, { loading }] =
    useUpdateCalendarBookingStatusMutation()
  const client = useApolloClient()

  const approveBooking = async () => {
    if (!bookingID) return
    try {
      await updateBookingStatus({
        variables: {
          bookingID,
          status: BookingStatus.confirmed,
        },
      })

      toast({
        title: 'Booking confirmed',
        description: 'Your booking has been confirmed',
      })
      await client.refetchQueries({ include: ['getCalendarBookings'] })
    } catch (error) {
      console.error('Failed to update booking status:', error)
      toast({
        title: 'Error updating booking status',
        description: 'Please try again',
      })
    }
  }

  const rejectBooking = async (reasonRejected: string) => {
    if (!bookingID) return
    try {
      await updateBookingStatus({
        variables: {
          bookingID,
          status: BookingStatus.canceled,
          reasonRejected,
        },
      })

      toast({
        title: 'Booking has been rejected',
        description: 'We’ve notified the supporter and refunded their payment.',
      })
      await client.refetchQueries({ include: ['getCalendarBookings'] })
    } catch (error) {
      console.error('Failed to update booking status:', error)
      toast({
        title: 'Error updating booking status',
        description: 'Please try again',
      })
    }
  }

  const approveAllBookings = async () => {
    if (!bookingsData?.length) return

    // Filter out only bookings that are not yet confirmed
    const pendingBookings = bookingsData.filter(
      (booking) => booking.status === BookingStatus.pending
    )

    if (pendingBookings.length === 0) {
      toast({
        title: 'No pending bookings',
        description: 'All bookings are already confirmed.',
      })
      return
    }

    try {
      await Promise.all(
        pendingBookings.map((booking) =>
          updateBookingStatus({
            variables: {
              bookingID: booking.ID,
              status: BookingStatus.confirmed,
            },
          })
        )
      )

      toast({
        title: 'All bookings confirmed',
        description: `${pendingBookings.length} bookings were confirmed successfully.`,
      })

      await client.refetchQueries({ include: ['getCalendarBookings'] })
    } catch (error) {
      console.error('Failed to approve all bookings:', error)
      toast({
        title: 'Error confirming all bookings',
        description:
          'Some bookings may not have been confirmed. Please try again.',
      })
    }
  }

  return { approveBooking, rejectBooking, approveAllBookings, loading }
}

import { useGetCalendarBookingsQuery } from '@/queries/generated/graphql'
import { useAuthState } from '@/state'

export const useCalendarBookings = () => {
  const { isAuthenticated, userID } = useAuthState()

  const shouldFetch = isAuthenticated && userID !== null

  const { data, loading, error } = useGetCalendarBookingsQuery({
    variables: {
      userID: {
        _eq: userID,
      },
    },
    skip: !shouldFetch,
    fetchPolicy: 'network-only',
  })

  return {
    bookingsLoading: !shouldFetch || loading,
    bookingsError: error,
    bookings: data?.calendar_bookings || [],
  }
}

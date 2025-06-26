import { useUpdateCalendarAvailabilityMutation } from '@/queries/generated/graphql'

export const useUpdateCalendarAvailability = () => {
  const [_updateCalendarAvailability, { data, loading, error }] =
    useUpdateCalendarAvailabilityMutation()

  const updateCalendarAvailability = async ({
    productID,
    startDate,
    endDate,
    availabilityJson,
    slotDuration,
  }: {
    productID: string
    startDate: Date
    endDate: Date
    availabilityJson: any
    slotDuration: number
  }) => {
    try {
      const response = await _updateCalendarAvailability({
        variables: {
          productID,
          startDate,
          endDate,
          availabilityJson,
          slotDuration,
        },
      })
      return response
    } catch (error) {
      console.error(error)
    }
  }

  return {
    updateCalendarAvailability,
    updateCalendarAvailabilityData: data,
    updateCalendarAvailabilityLoading: loading,
    updateCalendarAvailabilityError: error,
  }
}

import { useCreateCalendarAvailabilityMutation } from '@/queries/generated/graphql'

export const useCalendarAvailability = () => {
  const [_createCalendarAvailability, { loading, error }] =
    useCreateCalendarAvailabilityMutation()

  const createCalendarAvailability = async ({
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
      const { data } = await _createCalendarAvailability({
        variables: {
          productID,
          startDate,
          endDate,
          availabilityJson,
          slotDuration,
        },
      })
      return data?.createCalendarAvailability
    } catch (error) {
      console.error(error)
    }
  }

  return {
    createCalendarAvailability,
    loading,
    error,
  }
}

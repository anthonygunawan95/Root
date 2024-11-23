import { useUpdateCalendarAvailabilityMutation } from "@/queries/generated/graphql";

export const useUpdateCalendarAvailability = () => {
  const [_updateCalendarAvailability, { data, loading, error }] =
    useUpdateCalendarAvailabilityMutation();

  const updateCalendarAvailability = async ({
    productID,
    rrulePattern,
    slotDuration,
  }: {
    productID: string;
    rrulePattern: string;
    slotDuration: number;
  }) => {
    try {
      const response = await _updateCalendarAvailability({
        variables: {
          productID,
          rrulePattern,
          slotDuration,
        },
      });
      return response;
    } catch (error) {
      console.error(error);
    }
  };

  return {
    updateCalendarAvailability,
    updateCalendarAvailabilityData: data,
    updateCalendarAvailabilityLoading: loading,
    updateCalendarAvailabilityError: error,
  };
};

import { useCreateCalendarAvailabilityMutation } from "@/queries/generated/graphql";

export const useCalendarAvailability = () => {
  const [_createCalendarAvailability, { loading, error }] =
    useCreateCalendarAvailabilityMutation();

  const createCalendarAvailability = async ({
    productID,
    rrulePattern,
    slotDuration,
  }: {
    productID: string;
    rrulePattern: string;
    slotDuration: number;
  }) => {
    try {
      const { data } = await _createCalendarAvailability({
        variables: {
          productID,
          rrulePattern,
          slotDuration,
        },
      });
      return data?.createCalendarAvailability;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return {
    createCalendarAvailability,
    loading,
    error,
  };
};

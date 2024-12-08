import { useAvailableTimeSlotsLazyQuery } from "@/queries/generated/graphql";

export const useAvailableTimeSlots = () => {
  const [_getAvailableTimeSlots, { data, loading, error }] =
    useAvailableTimeSlotsLazyQuery({
      fetchPolicy: "network-only",
    });

  const getAvailableTimeSlots = async ({
    productID,
    date,
  }: {
    productID: string;
    date: string;
  }) => {
    const response = await _getAvailableTimeSlots({
      variables: {
        productId: productID,
        date: date,
      },
      fetchPolicy: "network-only",
    });
    console.log("response: ", response);
    if (response) {
      return response.data?.availableTimeSlots || [];
    }
    return [];
  };

  return {
    availableTimeSlots: data,
    availableTimeSlotsLoading: loading,
    availableTimeSlotsError: error,
    getAvailableTimeSlots,
  };
};

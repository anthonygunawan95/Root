import { useBuyMeetingMutation } from "@/queries/generated/graphql";

export const useBuyMeeting = () => {
  const [_buyMeeting, { data, loading, error }] = useBuyMeetingMutation();

  const buyMeeting = async ({
    productID,
    date,
  }: {
    productID: string;
    date: string;
  }) => {
    try {
      const resp = await _buyMeeting({
        variables: {
          productId: productID,
          date: date,
        },
      });
      const success = resp.data?.buyMeeting;
      if (success) {
        return true;
      }
    } catch (e) {
      console.log("error: ", e);
    }
    return false;
  };

  return {
    buyMeeting: buyMeeting,
    buyMeetingData: data,
    buyMeetingLoading: loading,
    buyMeetingError: error,
  };
};

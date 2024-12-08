import { useBuyMeetingMutation } from "@/queries/generated/graphql";

export const useBuyMeeting = () => {
  const [_buyMeeting, { data, loading, error }] = useBuyMeetingMutation();

  const buyMeeting = async ({
    productID,
    date,
    email,
  }: {
    productID: string;
    date: string;
    email: string;
  }) => {
    console.log("buyMeeting: ", productID, date);
    try {
      const resp = await _buyMeeting({
        variables: {
          productId: productID,
          date: date,
          email: email,
        },
      });
      const success = resp.data?.buyMeeting;
      if (success) {
        return true;
      }
    } catch (e: any) {
      console.log("error: ", e);
      if (e.message === "calendar is not available") {
        alert(
          "This time slot is no longer available. Please choose another one."
        );
      }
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

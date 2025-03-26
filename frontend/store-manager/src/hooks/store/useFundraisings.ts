import {
  FundraisingCampaign,
  GetFundraisingsQuery,
  useGetFundraisingsLazyQuery,
} from "@/queries/generated/graphql";
import { useAuthState } from "@/state";
import { atom, useAtom } from "jotai";

// fundraisings atom
export const fundraisingsAtom = atom<
  GetFundraisingsQuery["creatorFundraisingCampaigns"]
>([]);

export const useFundraisings = () => {
  const { isAuthenticated } = useAuthState();
  const [_getFundraisings, { data, loading, error }] =
    useGetFundraisingsLazyQuery({
      fetchPolicy: "network-only",
    });
  const [fundraisings, setFundraisings] = useAtom(fundraisingsAtom);
  const getFundraisings = async () => {
    if (!isAuthenticated) return;

    const { data } = await _getFundraisings();

    // set fundraisings
    // force a new reference by creating a new array
    const newFundraisings = Array.isArray(data?.creatorFundraisingCampaigns)
      ? data.creatorFundraisingCampaigns.map((fundraising) => ({
          ...fundraising,
        })) // deep copy each fundraising
      : [];

    setFundraisings(newFundraisings);

    return data?.creatorFundraisingCampaigns;
  };

  return {
    loading,
    error,
    getFundraisings,
    fundraisings,
  };
};

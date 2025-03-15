import { useWhoamiQuery } from "@/queries/generated/graphql";
import { useAuthState } from "@/state";

export const useWhoami = () => {
  const { isAuthenticated } = useAuthState();
  const { data, loading, error } = useWhoamiQuery({
    skip: !isAuthenticated,
  });

  return {
    data,
    loading,
    error,
  };
};

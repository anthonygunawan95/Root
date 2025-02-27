import { useWhoamiQuery } from "@/queries/generated/graphql";
import { useQuery } from "@apollo/client";

export const useWhoami = () => {
  const { data, loading, error } = useWhoamiQuery();

  return {
    data,
    loading,
    error,
  };
};

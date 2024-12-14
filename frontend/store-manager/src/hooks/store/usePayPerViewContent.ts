import { usePayPerViewContentLazyQuery } from "@/queries/generated/graphql";

export const usePayPerViewContent = () => {
  const [_getPayPerViewContent, { data, loading, error }] =
    usePayPerViewContentLazyQuery();

  const getPayPerViewContentURL = async (productID: string) => {
    try {
      const { data, loading, error } = await _getPayPerViewContent({
        variables: {
          productID: productID,
        },
      });
      console.log("response: ", data?.payPerViewContent);
      return data?.payPerViewContent.fileURL || "";
    } catch (e) {
      console.log("error: ", e);
      return "";
    }
  };

  return {
    getPayPerViewContentURL,
    contentData: data,
    contentLoading: loading,
    contentError: error,
  };
};

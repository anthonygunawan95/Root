import {
  useStoreThemesLazyQuery,
  useUpdateThemeMutation,
} from "@/queries/generated/graphql";
import { useToast } from "@setia/ui";
import { useStore } from "../store";

export const useStoreThemes = () => {
  const [_getStoreThemes, { loading, error, data }] = useStoreThemesLazyQuery();
  const [
    _updateTheme,
    {
      loading: updateThemeLoading,
      error: updateThemeError,
      data: updateThemeData,
    },
  ] = useUpdateThemeMutation();
  const { toast } = useToast();
  const { refetchStore } = useStore();

  const getStoreThemes = async () => {
    const { data } = await _getStoreThemes();
    return data?.store_theme;
  };

  const updateTheme = async (storeID: string, themeID: string) => {
    try {
      const { data } = await _updateTheme({ variables: { storeID, themeID } });

      // toast success
      toast({
        title: "Theme updated",
        description: "Theme updated successfully",
      });

      // refetch store themes
      await refetchStore();

      return data?.updateTheme;
    } catch (error) {
      console.error(error);
      toast({
        title: "Error updating theme",
        description: "Failed to update theme",
      });
      return null;
    }
  };

  return {
    getStoreThemes,
    updateTheme,
    loading,
    error,
    data,
    updateThemeLoading,
    updateThemeError,
    updateThemeData,
  };
};

import { useStore } from "@/state";
import { Store_Stores } from "@/queries/generated/graphql";

import LoadingStore from "./LoadingStore";
import ThemeOne from "./ThemeOne";
import { ThemeTwo } from "./ThemeTwo";

export const StorePage = () => {
  const { store, storeLoading } = useStore();

  if (storeLoading) {
    return <LoadingStore />;
  }

  if (store?.themeID === 1) {
    return <ThemeOne store={store as Store_Stores} />;
  }

  if (store?.themeID === 2) {
    return <ThemeTwo store={store as Store_Stores} />;
  }

  return null;
};

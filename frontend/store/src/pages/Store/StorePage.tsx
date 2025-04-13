import { useStore } from "@/state";
import { Store_Stores } from "@/queries/generated/graphql";

import LoadingStore from "./LoadingStore";
import ThemeOne from "./ThemeOne";
import { ThemeTwo } from "./ThemeTwo";
import { useParams } from "react-router-dom";

export const StorePage = () => {
  const { store, storeLoading } = useStore();
  const { themeId = "1" } = useParams();

  if (storeLoading) {
    return <LoadingStore />;
  }

  if (parseInt(themeId) === 1) {
    return <ThemeOne store={store as Store_Stores} />;
  }

  if (parseInt(themeId) === 2) {
    return <ThemeTwo store={store as Store_Stores} />;
  }

  return null;
};

import { useStore } from "@/state";
import { Store_Stores } from "@/queries/generated/graphql";

import LoadingStore from "./LoadingStore";
import ThemeOne from "./ThemeOne";
import { ThemeTwo } from "./ThemeTwo";
import { useEffect } from "react";
import { useTracking } from "@/state/analytics/useTracking";
import { useParams } from "react-router-dom";

export const StorePage = () => {
  const { store, storeLoading } = useStore();
  const { themeId = "1" } = useParams();

  // track store view
  const { slug } = useParams();
  const { trackStoreView } = useTracking();
  useEffect(() => {
    const track = async (slug: string) => {
      await trackStoreView(slug);
    };

    // track store view
    if (slug) {
      track(slug);
    }
  }, [slug]);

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

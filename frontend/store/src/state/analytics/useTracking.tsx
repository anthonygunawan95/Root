export const useTracking = () => {
  const trackStoreView = async (slug: string) => {
    await fetch(`${import.meta.env.VITE_BACKEND_URL}/track/store`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        slug: slug,
      }),
    });
  };

  const trackProductView = async (productID: string) => {
    await fetch(`${import.meta.env.VITE_BACKEND_URL}/track/product`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productID: productID,
      }),
    });
  };

  const trackProductLinkClick = async (productID: string) => {
    await fetch(`${import.meta.env.VITE_BACKEND_URL}/track/link`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productID: productID,
      }),
    });
  };

  return {
    trackStoreView,
    trackProductView,
    trackProductLinkClick,
  };
};

import { useAnalytics } from "@/hooks/analytics/useAnalytics";
import { useAuthState } from "@/state";
import { useEffect } from "react";
import { formatIDR } from "@setia/ui";
export const AnalyticsPage = () => {
  const { getCreatorAnalytics, loading, data, error } = useAnalytics();
  const { isAuthenticated } = useAuthState();

  useEffect(() => {
    if (isAuthenticated) {
      getCreatorAnalytics();
    }
  }, [isAuthenticated]);

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
      </div>

      {/** Analytics content */}
      <div className="p-6 flex flex-col gap-6 max-w-[1000px]">
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-500">Error: {error.message}</div>}
        {data && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="rounded-lg p-6 bg-neutral-50 border border-neutral-100 shadow-even flex flex-col gap-2">
              <h3 className="text-lg font-bold">Store Views</h3>
              <p className="text-3xl font-bold">
                {data.creatorAnalytics.storeViews}
              </p>
            </div>
            <div className="rounded-lg p-6 bg-neutral-50 border border-neutral-100 shadow-even flex flex-col gap-2">
              <h3 className="text-lg font-bold">Product Views</h3>
              <p className="text-3xl font-bold">
                {data.creatorAnalytics.productViews}
              </p>
            </div>
            <div className="rounded-lg p-6 bg-neutral-50 border border-neutral-100 shadow-even flex flex-col gap-2">
              <h3 className="text-lg font-bold">Total Orders</h3>
              <p className="text-3xl font-bold">
                {data.creatorAnalytics.orders}
              </p>
            </div>
            <div className="rounded-lg p-6 bg-neutral-50 border border-neutral-100 shadow-even flex flex-col gap-2">
              <h3 className="text-lg font-bold">Total Revenue</h3>
              <p className="text-3xl font-bold">
                {formatIDR(data.creatorAnalytics.revenues)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import { useEffect, useMemo, useState } from "react";
import { useAtomValue } from "jotai";
import { ProductWithTips, Tip } from "@/queries/generated/graphql";
import { formatIDR } from "@setia/ui";
import { useAuthState } from "@/state";
import { useTips } from "@/hooks/store/useTips"; // You'll need to create this hook

export const TipsPage = () => {
  const { isAuthenticated } = useAuthState();
  const { data, loading, error, getTips } = useTips();

  useEffect(() => {
    if (isAuthenticated) {
      getTips();
    }
  }, [isAuthenticated]);

  // Sort tips by date (newest first)
  const sortedProductWithTips = useMemo(() => {
    if (!data?.creatorTips) return [];

    // Create a deep copy of the products array with their tips
    const productWithTips = data.creatorTips.map((product) => ({
      ...product,
      tips: product.tips ? [...product.tips] : [],
    }));

    // Sort the products copy
    return productWithTips
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .map((product) => ({
        ...product,
        tips: product.tips.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
      }));
  }, [data]);

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Tips</h2>
      </div>

      {/** Tips List */}
      <div className="p-6 flex flex-col gap-6 max-w-[1000px]">
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-red-500">Error: {error.message}</div>
        ) : sortedProductWithTips.length === 0 ? (
          <div className="text-neutral-500">No tips yet</div>
        ) : (
          sortedProductWithTips.map((product) => (
            <ProductTipItem key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
};

// Separate component for each tip item
const ProductTipItem = ({ product }: { product: ProductWithTips }) => {
  const [showAllTips, setShowAllTips] = useState(false);

  const displayedTips = useMemo(() => {
    const tips = product.tips || [];
    if (!showAllTips && tips.length > 5) {
      return tips.slice(0, 5);
    }
    return tips;
  }, [product.tips, showAllTips]);

  return (
    <div className="border border-neutral-200 rounded-lg p-4">
      {/* Product header */}
      <div className="mb-4">
        <h3 className="text-xl font-semibold">{product.title}</h3>
        <p className="text-neutral-600">{product.description}</p>
      </div>

      {/* Tips section */}
      <div className="mt-4">
        <div className="space-y-2">
          {displayedTips.length === 0 ? (
            <div className="text-neutral-500">No tips yet</div>
          ) : (
            displayedTips.map((tip) => (
              <div
                key={tip.id}
                className="flex flex-row justify-between p-4 bg-neutral-50 border border-neutral-200 rounded-md"
              >
                <div className="flex flex-col">
                  <p className="font-medium">
                    {tip.isAnonymous ? "Anonymous" : tip.userEmail}
                    <span className="font-normal"> sent you </span>
                    {formatIDR(tip.amount)}
                  </p>
                  <p className="text-sm text-neutral-600">{tip.message}</p>
                  {tip.youtubeURL && (
                    <a
                      href={tip.youtubeURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 mt-2"
                    >
                      View attached YouTube video
                    </a>
                  )}
                </div>
                <div>
                  <p className="text-xs text-neutral-500 text-right">
                    {new Date(tip.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {product.tips && product.tips.length > 5 && (
          <button
            onClick={() => setShowAllTips(!showAllTips)}
            className="mt-3 text-blue-600 hover:text-blue-800"
          >
            {showAllTips ? "Show Less" : "Show More"}
          </button>
        )}
      </div>
    </div>
  );
};

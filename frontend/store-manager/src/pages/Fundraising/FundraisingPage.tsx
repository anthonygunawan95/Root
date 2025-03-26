import { useFundraisings } from "@/hooks/store/useFundraisings";
import { useEffect, useMemo, useState } from "react";
import { useAtomValue } from "jotai";
import { fundraisingsAtom } from "@/hooks/store/useFundraisings"; // You'll need to create this atom
import { FundraisingCampaign } from "@/queries/generated/graphql";
import { formatIDR } from "@setia/ui";
import { useAuthState } from "@/state";

export const FundraisingPage = () => {
  const { isAuthenticated } = useAuthState();
  const { fundraisings, loading, error, getFundraisings } = useFundraisings();
  const fundraisingsList = useAtomValue(fundraisingsAtom); // Assuming you have this atom setup

  useEffect(() => {
    if (isAuthenticated) {
      getFundraisings();
    }
  }, [isAuthenticated]);

  // Sort fundraisings by date (newest first)
  const sortedFundraisings = useMemo(() => {
    if (!fundraisingsList) return [];
    return [...fundraisingsList].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [fundraisingsList]);

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Fundraisings</h2>
      </div>

      {/** Fundraisings List */}
      <div className="p-6 flex flex-col gap-6 max-w-[1000px]">
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-red-500">Error: {error.message}</div>
        ) : sortedFundraisings.length === 0 ? (
          <div className="text-neutral-500">No fundraisings yet</div>
        ) : (
          sortedFundraisings.map((fundraising) => (
            // @ts-ignore
            <FundraisingItem key={fundraising.id} fundraising={fundraising} />
          ))
        )}
      </div>
    </div>
  );
};

// Separate component for each fundraising item
const FundraisingItem = ({
  fundraising,
}: {
  fundraising: FundraisingCampaign;
}) => {
  const [showAllContributions, setShowAllContributions] = useState(false);

  // sort contributions by date (newest first)
  const sortedContributions = useMemo(() => {
    if (!fundraising.contributions) return [];
    return [...fundraising.contributions].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [fundraising.contributions]);

  const displayedContributions = useMemo(() => {
    const contributions = sortedContributions || [];
    if (!showAllContributions && contributions.length > 5) {
      return contributions.slice(0, 5);
    }
    return contributions;
  }, [sortedContributions, showAllContributions]);

  const totalRaised = useMemo(() => {
    return (sortedContributions || []).reduce(
      (sum, contribution) => sum + contribution.amount,
      0
    );
  }, [sortedContributions]);

  const progressPercentage = Math.min(
    (totalRaised / fundraising.goalAmount) * 100,
    100
  );

  return (
    <div className="border border-neutral-200 rounded-lg p-4">
      <div className="mb-4">
        <h3 className="text-xl font-semibold">{fundraising.title}</h3>
        <p className="text-neutral-600">{fundraising.description}</p>

        {/* Progress section */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-neutral-600">
              {formatIDR(totalRaised)} raised
            </span>
            <span className="text-sm text-neutral-600">
              Goal: {formatIDR(fundraising.goalAmount)}
            </span>
          </div>
          <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="mt-1 text-sm text-neutral-600 text-right">
            {progressPercentage.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Contributions section */}
      <div className="mt-4">
        <h4 className="text-lg font-medium mb-2">Contributions</h4>
        <div className="space-y-2">
          {displayedContributions.length === 0 ? (
            <div className="text-neutral-500">No contributions yet</div>
          ) : (
            displayedContributions.map((contribution) => (
              <div
                key={contribution.id}
                className="flex flex-row justify-between p-4 bg-neutral-50 border border-neutral-200 rounded-md"
              >
                <div className="flex flex-col ">
                  <p className="font-medium">
                    {contribution.isAnonymous
                      ? "Anonymous"
                      : contribution.userEmail}
                    <span className="font-normal"> sent you </span>
                    {formatIDR(contribution.amount)}
                  </p>
                  <p className="text-sm text-neutral-600">
                    {contribution.message}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500 text-right">
                    {new Date(contribution.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {fundraising.contributions && fundraising.contributions.length > 5 && (
          <button
            onClick={() => setShowAllContributions(!showAllContributions)}
            className="mt-3 text-blue-600 hover:text-blue-800"
          >
            {showAllContributions ? "Show Less" : "Show More"}
          </button>
        )}
      </div>
    </div>
  );
};

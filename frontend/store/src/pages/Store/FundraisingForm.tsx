import {
  CreateFundraisingCampaignInput,
  CreateFundraisingContributionInput,
} from "@/queries/generated/graphql";
import { useStoreState } from "@/state";
import { useTracking } from "@/state/analytics/useTracking";
import {
  Button,
  Checkbox,
  formatDate,
  formatDateDDMMYYYY,
  formatIDR,
  Input,
  Progress,
} from "@setia/ui";
import { XIcon } from "lucide-react";
import { useRef } from "react";
import { useEffect, useState } from "react";

export const FundraisingForm = () => {
  const {
    selectedProduct,
    setProductType,
    setPaymentPopupOpen,
    fundraisingContribution,
    setFundraisingContribution,
    setSelectedProduct,
  } = useStoreState();

  // update fundraising campaign id
  useEffect(() => {
    if (selectedProduct) {
      setFundraisingContribution({
        ...fundraisingContribution,
        campaignID: selectedProduct.campaign?.ID,
      });
    }
  }, [selectedProduct]);

  // track product view
  const { trackProductView } = useTracking();
  useEffect(() => {
    const track = async () => {
      await trackProductView(selectedProduct?.ID);
    };

    track();
  }, [selectedProduct]);

  const onSubmit = async () => {
    try {
      console.log("on submit", selectedProduct, fundraisingContribution);
      if (selectedProduct && fundraisingContribution.userEmail !== "") {
        console.log("fundraisingContribution: ", fundraisingContribution);
        setPaymentPopupOpen(true);
        setProductType("fundraising");
      }
    } catch (e) {
      console.log(e);
    }
  };

  const formRef = useRef<HTMLDivElement>(null);

  if (!selectedProduct) return null;

  const totalFund =
    selectedProduct.campaign?.contributions?.reduce(
      (acc, val) => acc + val.amount,
      0
    ) || 0;

  return (
    <>
      <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
        {/** close button */}
        <Button
          className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
          onClick={() => setSelectedProduct(null)}
        >
          <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
        </Button>

        <div className="relative overflow-y-auto max-h-[calc(90dvh)] pb-[320px] w-full">
          {/** header */}
          <div className="p-4 pb-0 flex flex-col gap-1 mb-8">
            <div className="flex justify-between items-center mb-2 md:mb-3">
              <h3 className="font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                {selectedProduct.campaign?.title}
              </h3>
              <span className="text-xs text-black-700">
                Until{" "}
                {formatDateDDMMYYYY(
                  selectedProduct.campaign?.deadline,
                  "dd MMM yy"
                )}
              </span>
            </div>

            <div className="h-2 md:h-3 bg-[#eaecf0] rounded-full mb-3">
              <Progress
                value={(totalFund / selectedProduct.campaign?.amount) * 100}
              />

              <div className="flex justify-between text-xs mt-2 mb-4">
                <div>
                  <p className="text-black-700">Have Funded</p>
                  <p className="font-bold">{formatIDR(totalFund)}</p>
                </div>
                <div className="text-right">
                  <p className="text-black-700">Targeted Fund</p>
                  <p className="font-bold">
                    {formatIDR(selectedProduct.campaign?.amount)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/** description */}
          <div className="h-full p-4">
            <p className="text-sm text-black-700">
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
              {selectedProduct.description}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={fundraisingContribution.userEmail}
              onChange={(e) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
                  userEmail: e.target.value,
                })
              }
              placeholder="Enter your email"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base !px-3"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="number"
              value={fundraisingContribution.amount}
              onChange={(e) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
                  amount: parseInt(e.target.value),
                })
              }
              placeholder="Enter your amount"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base"
              prefix="IDR"
              prefixClassName="!pr-1 !text-base"
            />
          </div>
          <div className="flex flex-col gap-1">
            <textarea
              value={fundraisingContribution.message}
              onChange={(e) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
                  message: e.target.value,
                })
              }
              placeholder="Enter your message"
              className="rounded-xl p-3 !text-base bg-white focus:border-black border border-neutral-300"
              rows={3}
            />
          </div>
          <div className="flex flex-row items-center gap-2 my-1">
            <Checkbox
              checked={fundraisingContribution.isAnonymous}
              onCheckedChange={(checked) =>
                setFundraisingContribution({
                  ...fundraisingContribution,
                  isAnonymous: checked ? true : false,
                })
              }
              className="shadow-none"
              id="fundraising-anonymous"
            />
            <label
              htmlFor="fundraising-anonymous"
              className="text-sm text-black-700"
            >
              I want to remain anonymous
            </label>
          </div>
          <Button
            variant="primary"
            width="full"
            size="xl"
            disabled={
              fundraisingContribution.userEmail === "" ||
              fundraisingContribution.amount === 0
            }
            onClick={() => onSubmit()}
            className="!rounded-xl !bg-[#A27035]"
          >
            <p className="text-base">{selectedProduct.ctaText}</p>
          </Button>
        </div>
      </div>
    </>
  );
};

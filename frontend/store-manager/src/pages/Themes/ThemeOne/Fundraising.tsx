import { Bookmark, Info } from "lucide-react";
import { useRef, useState } from "react";

import { Button, Progress } from "@setia/ui";
import { Store_Products } from "@/queries/generated/graphql";

interface Props {
  fundraising: Store_Products;
}

const formatDate = (date: string | Date) => {
  const d = new Date(date);
  return d.toLocaleDateString("id-ID");
};

const formatIDR = (number: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

const Fundraising = ({ fundraising }: Props) => {
  const campaign = fundraising.campaign;

  const totalFund =
    campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0;

  return (
    <div className="bg-[#282828] rounded-lg overflow-hidden p-4">
      <div className="text-white mb-6">
        <div className="flex items-center mb-2">
          <h3 className="text-lg font-bold">{fundraising.name}</h3>
          <Bookmark className="ml-2 w-5 h-5 text-white" />
        </div>
        <p className="text-xs text-gray-300 mb-4">{fundraising.description}</p>

        <div className="flex justify-center">
          <img
            src={fundraising.imageURL || "/placeholder.svg"}
            alt={fundraising.name}
            width={80}
            height={80}
            className="w-full h-64 object-cover rounded-md"
          />
        </div>
      </div>

      {campaign && (
        <div className="bg-white rounded-lg p-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
            <h3 className="font-bold">{campaign?.title}</h3>
            <span className="text-xs text-[#9d9fa1] mt-1 sm:mt-0">
              {formatDate(campaign?.deadline)}
            </span>
          </div>

          <div className="h-2 bg-[#eaecf0] rounded-full mb-3">
            <Progress value={(totalFund / campaign?.amount) * 100} />
          </div>

          <div className="flex justify-between text-xs mb-3">
            <div>
              <p className="text-[#9d9fa1]">Have Funded</p>
              <p className="font-bold">{formatIDR(totalFund)}</p>
            </div>
            <div className="text-right">
              <p className="text-[#9d9fa1]">Targeted Fund</p>
              <p className="font-bold">{formatIDR(campaign?.amount)}</p>
            </div>
          </div>

          <div className="flex gap-2 justify-center items-center">
            <Button className="flex items-center justify-center rounded-md border border-[#eaecf0] px-3 py-2 text-sm flex-1 hover:bg-[#f9f9f9] transition-colors">
              More Information
              <Info className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fundraising;

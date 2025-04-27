import { useRef, useState } from "react";
import { useParams } from "react-router-dom";

import { Store_Products } from "@/queries/generated/graphql";
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  useToast,
} from "@setia/ui";
import { useTips } from "@/state/store/useTips";
import { useStoreState } from "@/state";

interface Props {
  tip: Store_Products;
}

const Tip = ({ tip }: Props) => {
  const { slug } = useParams();

  const { setSelectedProduct } = useStoreState();

  return (
    <div>
      <p className="text-center mb-3 text-sm">
        For more products from <b>@{slug}</b>
      </p>
      <div className="px-4 md:px-6 lg:px-8 flex gap-2 md:gap-4">
        <Button
          className="flex-1 border-2 border-[#a27035] py-3 font-semibold text-[#A27035] h-12 rounded-xl"
          onClick={() => setSelectedProduct(tip)}
        >
          {tip.ctaText}
        </Button>
      </div>
    </div>
  );
};

export default Tip;

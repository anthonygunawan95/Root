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

interface Props {
  tip: Store_Products;
}

const Tip = ({ tip }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <p className="text-center mb-3 text-sm">For more products</p>
      <div className="px-4 md:px-6 lg:px-8 flex gap-2 md:gap-4">
        <Button className="flex-1 bg-[#a27035] text-white rounded-md py-3 font-medium">
          Subscribe
        </Button>
        <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
          <DialogTrigger asChild>
            <Button className="flex-1 border border-[#a27035] rounded-md py-3 font-medium">
              {tip.ctaText}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{tip?.name}</DialogTitle>
              <DialogDescription>{tip?.description}</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Tip;

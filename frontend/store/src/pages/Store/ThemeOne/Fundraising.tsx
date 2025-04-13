import { Bookmark, Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
  Progress,
  useToast,
} from "@setia/ui";
import { Store_Products } from "@/queries/generated/graphql";
import { useFundraisingContributions } from "@/state/store/useFundraisingContributions";
import { useTracking } from "@/state/analytics/useTracking";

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

  const amountRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const totalFund =
    campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0;

  const { createContribution, loading } = useFundraisingContributions();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      messageRef.current?.value === "" ||
      emailRef.current?.value === "" ||
      amountRef.current?.value === ""
    ) {
      toast({
        title: "Failed",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    await createContribution({
      amount: parseInt(amountRef.current?.value || "0"),
      campaignID: campaign?.ID,
      isAnonymous,
      message: messageRef.current?.value || "",
      userEmail: emailRef.current?.value || "",
    });

    setIsOpen(false);
  };

  // track product view
  const { trackProductView } = useTracking();
  useEffect(() => {
    const track = async () => {
      await trackProductView(fundraising.ID);
    };

    if (isOpen) {
      track();
    }
  }, [fundraising, isOpen]);

  return (
    <div className="bg-[#282828] rounded-lg overflow-hidden p-4 md:p-5">
      <div className="text-white mb-6 md:mb-8">
        <div className="flex items-center mb-2">
          <h3 className="text-lg font-bold md:text-xl">{fundraising.name}</h3>
          <Bookmark className="ml-2 w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <p className="text-xs text-gray-300 md:text-sm mb-4">
          {fundraising.description}
        </p>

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
        <div className="bg-white rounded-lg p-4 md:p-5">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 md:mb-3">
            <h3 className="font-bold md:text-lg">{campaign?.title}</h3>
            <span className="text-xs text-[#9d9fa1] mt-1 sm:mt-0 md:text-sm">
              {formatDate(campaign?.deadline)}
            </span>
          </div>

          <div className="h-2 md:h-3 bg-[#eaecf0] rounded-full mb-3 md:mb-4">
            <Progress value={(totalFund / campaign?.amount) * 100} />
          </div>

          <div className="flex justify-between text-xs md:text-sm mb-3 md:mb-4">
            <div>
              <p className="text-[#9d9fa1]">Have Funded</p>
              <p className="font-bold">{formatIDR(totalFund)}</p>
            </div>
            <div className="text-right">
              <p className="text-[#9d9fa1]">Targeted Fund</p>
              <p className="font-bold">{formatIDR(campaign?.amount)}</p>
            </div>
          </div>

          <div className="flex gap-2 md:gap-3 justify-center items-center">
            <Button className="flex items-center justify-center rounded-md border border-[#eaecf0] px-3 py-2 text-sm md:text-base md:py-3 flex-1 hover:bg-[#f9f9f9] transition-colors">
              More Information
              <Info className="w-4 h-4 ml-1 md:w-5 md:h-5" />
            </Button>
            <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
              <DialogTrigger asChild>
                <Button className="flex items-center justify-center rounded-md bg-[#a27035] text-white px-3 py-2 text-sm md:text-base md:py-3 flex-1 sm:mt-0 hover:bg-[#b88040] transition-colors">
                  {fundraising?.ctaText}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>{campaign?.title}</DialogTitle>
                  <DialogDescription>{campaign?.description}</DialogDescription>
                </DialogHeader>
                <form className="grid gap-4 py-4" onSubmit={handleSubmit}>
                  <Input
                    id="amount"
                    ref={amountRef}
                    placeholder="Amount"
                    className="w-full"
                  />
                  <Input
                    id="message"
                    ref={messageRef}
                    placeholder="Message"
                    className="w-full"
                  />
                  <Input
                    id="email"
                    ref={emailRef}
                    placeholder="Email"
                    className="w-full"
                  />
                  <div className="space-x-2">
                    <Checkbox
                      checked={isAnonymous}
                      onChange={() => setIsAnonymous(!isAnonymous)}
                    />{" "}
                    <span>Anonymous</span>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#a27035] text-white py-3 rounded-lg mt-4 font-medium md:py-4 md:text-base"
                    disabled={loading}
                  >
                    Submit
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fundraising;

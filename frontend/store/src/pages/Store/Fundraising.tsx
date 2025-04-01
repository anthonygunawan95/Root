import { Bookmark, Info } from "lucide-react";
import { useRef, useState } from "react";

import { Button, Checkbox, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, Input, Progress, useToast } from "@setia/ui";
import { Store_Products } from "@/queries/generated/graphql";
import { useFundraisingContributions } from "@/state/store/useFundraisingContributions";

interface Props {
  fundraising: Store_Products
}

const formatDate = (date: string | Date) => {
  const d = new Date(date)
  return d.toLocaleDateString('id-ID')
}

const formatIDR = (number: number)=>{
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
}

const Fundraising = ({ fundraising }: Props) => {
  const campaign = fundraising.campaign

  const amountRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  
  const [isOpen, setIsOpen] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const totalFund = campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0;

  const { createContribution, loading } = useFundraisingContributions();
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (messageRef.current?.value === '' || emailRef.current?.value === '' || amountRef.current?.value === '') {
      toast({
        title: "Failed",
        description: "Please fill in all fields",
        variant: 'destructive',
      })
      return
    }
    
    await createContribution({
      amount: parseInt(amountRef.current?.value || '0'),
      campaignID: campaign?.ID,
      isAnonymous,
      message: messageRef.current?.value || '',
      userEmail: emailRef.current?.value || ''
    })

    setIsOpen(false)
  }

  return ( 
    <div className="bg-[#282828] rounded-lg overflow-hidden p-4 md:p-5">
      {/* Mind Games directly on black background */}
      <div className="text-white mb-6 md:mb-8">
        <div className="flex items-center mb-2">
          <h3 className="text-lg font-bold md:text-xl">{fundraising.name}</h3>
          <Bookmark className="ml-2 w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <p className="text-xs text-gray-300 md:text-sm mb-4">
          {fundraising.description}
        </p>

        {/* Game board */}
        <div className="flex justify-center">
          <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-[#a27035] rounded-md grid grid-cols-2 grid-rows-2 gap-2 p-2">
            <div className="bg-purple-500 rounded-md flex items-center justify-center">
              <div className="w-1/2 h-1/2 bg-purple-300 rounded-full"></div>
            </div>
            <div className="bg-green-500 rounded-md flex items-center justify-center">
              <div className="w-2/3 h-1/3 bg-green-300 rounded"></div>
            </div>
            <div className="bg-blue-500 rounded-md flex items-center justify-center">
              <div className="w-1/3 h-2/3 bg-blue-300 rounded"></div>
            </div>
            <div className="bg-yellow-500 rounded-md flex items-center justify-center">
              <div className="w-1/2 h-1/2 bg-yellow-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Fundraising Tracker with white background inside black container */}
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
                  <Checkbox checked={isAnonymous} onChange={() => setIsAnonymous(!isAnonymous)} /> <span>Anonymous</span>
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
    </div>
  );
}
 
export default Fundraising;
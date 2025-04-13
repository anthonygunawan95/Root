import { useRef, useState } from "react";
import { useParams } from "react-router-dom";

import { Store_Products } from "@/queries/generated/graphql";
import { Button, Checkbox, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, Input, useToast } from "@setia/ui";
import { useTips } from "@/state/store/useTips";

interface Props {
  tip: Store_Products
}

const Tip = ({ tip }: Props) => {
  const { slug } = useParams()

  const amountRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  
  const [isOpen, setIsOpen] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  
  const { createTip, loading } = useTips();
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
    
    await createTip({
      amount: parseInt(amountRef.current?.value || '0'),
      productID: tip?.ID,
      isAnonymous,
      message: messageRef.current?.value || '',
      userEmail: emailRef.current?.value || '',
      youtubeURL: ''
    })

    setIsOpen(false)
  }

  return (
    <div>
      <p className="text-center mb-3 text-sm">For more products from <b>@{slug}</b></p>
      <div className="px-4 md:px-6 lg:px-8 flex gap-2 md:gap-4">
        <Button className="flex-1 bg-[#a27035] text-white rounded-md py-3 font-medium md:py-4 md:text-lg">
          Subscribe
        </Button>
        <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
          <DialogTrigger asChild>
            <Button className="flex-1 border border-[#a27035] rounded-md py-3 font-medium md:py-4 md:text-lg">
              {tip.ctaText}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{tip?.name}</DialogTitle>
              <DialogDescription>{tip?.description}</DialogDescription>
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
  );
}
 
export default Tip;
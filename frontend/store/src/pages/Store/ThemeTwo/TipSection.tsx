import { Store_Products } from "@/queries/generated/graphql";
import { useTips } from "@/state/store/useTips";
import { Button, classNames, formatSats, Input, toast } from "@setia/ui";
import { useState } from "react";

interface Props {
  fullName: string;
  tip: Store_Products
}

const nominals = [25_000, 50_000, 100_000, 250_000, 500_000]

const TipSection = ({ fullName, tip }: Props) => {
  const [amount, setAmount] = useState(0)
  const [message, setMessage] = useState("")
  const { createTip, loading } = useTips();

  const selectAmount = (data: number) => {
    if (data === amount) {
      setAmount(0)
      return
    }

    setAmount(data)
  }

  const submitTip = async () => {
    if (amount === 0 || message === '') {
      toast({
        title: "Failed",
        description: "Please fill in all fields",
        variant: 'destructive',
      })
      return
    }

    await createTip({
      amount: amount,
      productID: tip?.ID,
      isAnonymous: true,
      message: message,
      userEmail: "darren@root.co",
      youtubeURL: ''
    })

    setAmount(0)
    setMessage("")
  }

  return (
    <section className="px-4 py-6 md:p-8 lg:p-12">
      <h3 className="text-xl font-bold italic text-center md:text-2xl">
        Start tipping for
      </h3>
      <h2 className="text-3xl font-bold italic text-center md:text-4xl">
        {fullName}
      </h2>

      <p className="text-sm text-center text-[#4b4b4b] mt-2 md:text-base">
        Tip amount (in IDR)
      </p>

      <div className="grid grid-cols-3 gap-2 mt-3 md:gap-4">
        {nominals.map((data) => (
          <button
            key={data}
            className={
              classNames(
                "border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base",
                amount === data ? "border-[#a27035] text-[#a27035]" : ""
              )
            }
            onClick={() => selectAmount(data)}
          >
            {formatSats(data)}
          </button>
        ))}
        <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
          Custom
        </button>
      </div>

      <div className="mt-4">
        <Input className="w-full rounded-xl h-12" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      <Button
        className="w-full bg-[#a27035] text-white py-3 rounded-lg mt-4 font-medium md:py-4 md:text-base"
        disabled={loading}
        onClick={submitTip}
      >
        {tip.ctaText}
      </Button>
    </section>
  );
}
 
export default TipSection;
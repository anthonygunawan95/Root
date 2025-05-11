import { Store_Products } from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { useTips } from '@/state/store/useTips'
import {
  Button,
  classNames,
  formatCurrency,
  formatIDR,
  formatIDRWithoutRp,
  formatSats,
  Input,
  toast,
} from '@setia/ui'
import { useState } from 'react'

interface Props {
  fullName: string
  tip: Store_Products
}

const nominals = [25_000, 50_000, 100_000, 250_000, 500_000]

const TipSection = ({ fullName, tip }: Props) => {
  const [amount, setAmount] = useState(0)
  const [message, setMessage] = useState('')
  const { createTip, loading } = useTips()

  const { setSelectedProduct, setTipsParams } = useStoreState()

  const selectAmount = (data: number) => {
    if (data === amount) {
      setAmount(0)
      return
    }

    setAmount(data)
  }

  const submitTip = async () => {
    if (amount <= 0) {
      toast({
        title: 'Failed',
        description: 'Please fill in the amount',
        variant: 'destructive',
      })
      return
    }

    await createTip({
      amount: amount,
      productID: tip?.ID,
      isAnonymous: true,
      message: message,
      userEmail: 'darren@root.co',
      youtubeURL: '',
    })

    setAmount(0)
    setMessage('')
  }

  return (
    <section className="px-4 py-6 md:p-8 lg:p-12">
      <h3 className="text-xl font-bold italic text-center md:text-2xl">
        Start{' '}
        <span className="text-black text-2xl font-['GentyDemo']">root</span> ing
        for
      </h3>
      <h2 className="text-4xl font-bold italic text-center font-['GentyDemo']">
        {fullName}
      </h2>

      <p className="text-base text-center text-black/70 mt-2">
        Tip amount (in IDR)
      </p>

      <div className="grid grid-cols-3 gap-2 mt-3 md:gap-4">
        {nominals.map((data) => (
          <button
            key={data}
            className={classNames(
              'border border-[#d9d9d9] rounded-xl py-2 text-sm md:py-3 md:text-base',
              amount === data ? 'border-[#a27035] text-[#a27035]' : ''
            )}
            onClick={() => selectAmount(data)}
          >
            {formatIDRWithoutRp(data)}
          </button>
        ))}
        <button className="border border-[#d9d9d9] rounded-xl py-2 text-sm md:py-3 md:text-base">
          Custom
        </button>
      </div>

      <div className="mt-4">
        <Input
          className="w-full rounded-xl h-12"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <Button
        className="w-full bg-[#a27035] text-white py-3 rounded-xl mt-4 font-medium"
        disabled={loading}
        size="xl"
        onClick={() => {
          setSelectedProduct(tip)
          setTipsParams({
            amount: amount,
            message: message,
            isAnonymous: false,
            productID: tip?.ID,
            userEmail: '',
            youtubeURL: '',
          })
        }}
      >
        {tip.ctaText}
      </Button>
    </section>
  )
}

export default TipSection

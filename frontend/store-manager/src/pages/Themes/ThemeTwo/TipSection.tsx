import { Store_Products } from '@/queries/generated/graphql'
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

  const selectAmount = (data: number) => {
    if (data === amount) {
      setAmount(0)
      return
    }

    setAmount(data)
  }

  return (
    <section className="px-4 py-6">
      <h3 className="text-xl font-bold italic text-center">
        Start{' '}
        <span className="text-black text-2xl pacifico font-black">root</span>{' '}
        ing for
      </h3>
      <h2 className="text-4xl font-bold italic text-center pacifico">
        {fullName}
      </h2>

      <p className="text-base text-center text-black/70 mt-2">
        Tip amount (in IDR)
      </p>

      <div className="grid grid-cols-3 gap-2 mt-3">
        {nominals.map((data) => (
          <button
            key={data}
            className={classNames(
              'border border-[#d9d9d9] rounded-xl py-2 text-sm',
              amount === data ? 'border-[#a27035] text-[#a27035]' : ''
            )}
            onClick={() => selectAmount(data)}
          >
            {formatIDRWithoutRp(data)}
          </button>
        ))}
        <button className="border border-[#d9d9d9] rounded-xl py-2 text-sm">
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
        size="xl"
      >
        {tip.ctaText}
      </Button>
    </section>
  )
}

export default TipSection

import { Store_Products } from '@/queries/generated/graphql'
import {
  Button,
  classNames,
  CurrencyFormField,
  formatIDR,
  formatIDRWithoutRp,
  formatSats,
  Input,
  toast,
} from '@setia/ui'
import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'

interface Props {
  fullName: string
  tip: Store_Products
}

const nominals = [25_000, 50_000, 100_000, 250_000, 500_000]

const TipSection = ({ fullName, tip }: Props) => {
  const { slug } = useParams()
  const [amount, setAmount] = useState(0)
  const [message, setMessage] = useState('')
  const sectionRef = useRef<HTMLElement>(null)
  const [isCustom, setIsCustom] = useState(false)

  const selectAmount = (data: number) => {
    if (data === (amount || 0)) {
      setAmount(0)
      return
    }

    setIsCustom(false)
    setAmount(data)
  }

  const handleCustom = () => {
    setIsCustom((prev) => !prev)
    setAmount(0)
  }

  return (
    <section ref={sectionRef} className="px-4 py-6 md:p-8 lg:p-12">
      <h3 className="text-xl font-bold italic text-center md:text-2xl">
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
        <button
          className={classNames(
            'border border-[#d9d9d9] rounded-xl py-2 text-sm md:py-3 md:text-base',
            isCustom ? 'border-[#a27035] text-[#a27035]' : ''
          )}
          onClick={handleCustom}
        >
          Custom
        </button>
      </div>

      <div className="flex flex-col gap-2 mt-4">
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

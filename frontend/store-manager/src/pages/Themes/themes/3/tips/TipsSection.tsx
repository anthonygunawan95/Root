import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, formatIDR, Progress } from '@setia/ui'
import * as motion from 'motion/react-client'
import { ProductType } from '@/queries/generated/graphql'
import { useStore } from '@/features/store/hooks'

const TIP_OPTIONS = [
  {
    amount: 10_000,
    description: 'Just a little support 💖👍',
  },
  {
    amount: 25_000,
    description: 'Love your work! 🎨❤️',
  },
  {
    amount: 50_000,
    description: 'For your next creation 😊🎁',
  },
  {
    amount: 100_000,
    description: 'I am a big fan! 🌟🙋‍♂️',
  },
]
export const TipsSection = () => {
  const { store } = useStore()
  const tips = store?.products?.find(
    (product) => product.type === ProductType.Tips
  )

  if (!tips) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-center mb-6">
          Show your appreciation!
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {TIP_OPTIONS.map((option) => (
          <div
            key={option.amount}
            className="flex flex-col gap-2 rounded-3xl bg-neutral-50 p-6"
          >
            <p className="text-xl text-black font-bold">
              {formatIDR(option.amount)}
            </p>
            <p className="text-sm text-black">{option.description}</p>
          </div>
        ))}
        <div
          key={'custom'}
          className="flex flex-col gap-2 rounded-3xl bg-neutral-50 p-6 col-span-2"
        >
          <p className="text-xl text-black font-bold">Custom</p>
          <p className="text-sm text-black">Write my own message ✍️💬</p>
        </div>
      </div>
    </motion.section>
  )
}

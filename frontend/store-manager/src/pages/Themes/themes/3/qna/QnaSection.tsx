import { useEffect, useRef } from 'react'

import * as motion from 'motion/react-client'
import { ProductType } from '@/queries/generated/graphql'
import { useStore } from '@/features/store/hooks'

export const QnaSection = () => {
  const { store } = useStore()
  const qna = store?.products?.find(
    (product) => product.type === ProductType.Qa
  )

  if (!qna) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-center mb-6 max-w-[80%] self-center">
          Feel free to ask me anything you'd like!
        </h2>
        <div className="self-center w-[120px] aspect-square rounded-full bg-[#73DA7A] flex items-center justify-center">
          <p className="text-base font-semibold text-center text-black">
            Ask me anything
          </p>
        </div>
      </div>
    </motion.section>
  )
}

import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, formatIDR, Progress } from '@setia/ui'
import { useStore } from '@/features/store/hooks'
import * as motion from 'motion/react-client'
import { ProductType } from '@/queries/generated/graphql'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export const QnaSection = () => {
  const { store } = useStore()
  const qna = store?.products?.find(
    (product) => product.type === ProductType.Qa
  )

  if (!qna) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-5xl font-bold mb-6">Ask me anything</h2>
        <p className="text-white/70 mb-6">
          Feel free to ask me anything about my project or any other topic! I'm
          here for an engaging discussion!
        </p>
        <Button
          className="bg-[#333] rounded-lg flex items-center justify-between !px-3 !py-3"
          size="xl"
        >
          <p>{qna.ctaText || 'Feel free to ask'}</p>
          <ArrowRightIcon className="w-4 h-4 text-white/70" />
        </Button>
      </div>
    </motion.section>
  )
}

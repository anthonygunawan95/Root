import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, formatIDR, Progress } from '@setia/ui'
import { useStoreState } from '@/state'
import { tracker } from '@/utils/tracker'
import * as motion from 'motion/react-client'
import { ProductType } from '@/queries/generated/graphql'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const TIP_OPTIONS = [
  {
    amount: 10_000,
  },
  {
    amount: 25_000,
  },
  {
    amount: 50_000,
  },
  {
    amount: 100_000,
  },
]
export const TipsSection = () => {
  const { store, setTipsParams, tipsParams } = useStoreState()
  const tips = store?.products?.find(
    (product) => product.type === ProductType.Tips
  )

  // set selected product
  const { setSelectedProduct } = useStoreState()

  // Track fundraising section view when it appears on screen
  const sectionRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tracker.track('Product View', {
              product_id: tips?.ID,
              product_name: tips?.name,
              product_type: tips?.type,
              creator_slug: store?.slug || '',
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [tips?.ID, tips?.name, tips?.type, store?.slug])

  if (!tips) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8 text-white"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-5xl font-bold mb-6">Support me</h2>
      </div>
      <div className="flex flex-col gap-2">
        {TIP_OPTIONS.map((option) => (
          <div
            key={option.amount}
            className="flex items-center justify-between gap-2 rounded-lg bg-[#333] p-3"
            onClick={() => {
              setSelectedProduct(tips)
              setTipsParams({
                ...tipsParams,
                amount: option.amount,
                message: '',
              })
            }}
          >
            <p className="text-base text-white font-semibold">
              {formatIDR(option.amount)}
            </p>
            <ArrowRightIcon className="w-4 h-4 text-white/70" />
          </div>
        ))}
        <div
          key={'custom'}
          className="flex items-center justify-between gap-2 rounded-lg bg-[#333] p-3 cursor-pointer"
          onClick={() => {
            setSelectedProduct(tips)
            setTipsParams({
              ...tipsParams,
              amount: 0,
              message: '',
            })
          }}
        >
          <p className="text-base text-white font-semibold">Custom</p>
          <ArrowRightIcon className="w-4 h-4 text-white/70" />
        </div>
      </div>
    </motion.section>
  )
}

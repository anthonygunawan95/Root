import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, Progress } from '@setia/ui'
import { useStore } from '@/features/store/hooks'
import * as motion from 'motion/react-client'
import { ArrowRightIcon } from 'lucide-react'
import { withTimestamp } from '@/utils/function'

export const FundraisingSection = () => {
  const { store } = useStore()
  const fundraising = store?.products?.find(
    (product) => product.type === 'fundraising'
  )

  const campaign = fundraising?.campaign

  const totalFund =
    campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0

  if (!fundraising) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-5xl font-bold mb-6">Link to fund</h2>
      </div>
      <div className="flex gap-4 mb-6">
        <div className="flex flex-col justify-between w-full">
          <div className="flex flex-col gap-1 w-full">
            <h3 className="font-bold text-lg text-white">{fundraising.name}</h3>
            <p className="text-sm text-white/70">
              {formatDateDDMMYYYY(campaign?.createdAt, 'dd MMM')} -{' '}
              {formatDateDDMMYYYY(campaign?.deadline, 'dd MMM yyyy')}
            </p>
            <p className="text-sm text-white/70">
              {totalFund.toLocaleString()} / {campaign?.amount.toLocaleString()}
            </p>
          </div>
          <Button className="bg-[#333] rounded-lg flex items-center justify-between">
            <p>{fundraising.ctaText}</p>
            <ArrowRightIcon className="w-4 h-4 text-white/70" />
          </Button>
        </div>
        <img
          src={withTimestamp(fundraising.imageURLs[0] || '/placeholder.svg')}
          alt={fundraising.name}
          className="rounded-2xl w-[128px] !aspect-square object-cover"
        />
      </div>
    </motion.section>
  )
}

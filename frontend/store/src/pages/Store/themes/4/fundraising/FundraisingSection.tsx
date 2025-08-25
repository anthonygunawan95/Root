import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, Progress } from '@setia/ui'
import { useStoreState } from '@/state'
import { tracker } from '@/utils/tracker'
import * as motion from 'motion/react-client'
import { ArrowRightIcon } from 'lucide-react'

export const FundraisingSection = () => {
  const { store } = useStoreState()
  const fundraising = store?.products?.find(
    (product) => product.type === 'fundraising'
  )

  const campaign = fundraising?.campaign

  const totalFund =
    campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0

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
              product_id: fundraising?.ID,
              product_name: fundraising?.name,
              product_type: fundraising?.type,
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
  }, [fundraising?.ID, fundraising?.name, fundraising?.type, store?.slug])

  if (!fundraising) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8 text-white"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-5xl font-bold mb-6">Link to fund</h2>
      </div>
      <div
        className="flex gap-4 mb-6"
        onClick={() => {
          setSelectedProduct(fundraising)
        }}
      >
        <div className="flex flex-col justify-between w-full">
          <div className="flex flex-col gap-1 w-full">
            <h3 className="font-bold text-lg text-white leading-tight">
              {fundraising.name}
            </h3>
            <p className="text-sm text-white/70">
              {formatDateDDMMYYYY(campaign?.createdAt, 'dd MMM')}
              {campaign?.deadline &&
                `- ${formatDateDDMMYYYY(campaign?.deadline, 'dd MMM yyyy')}`}
            </p>
            <p className="text-sm text-white/70">
              {totalFund.toLocaleString()} / {campaign?.amount.toLocaleString()}
            </p>
          </div>
          <Button className="bg-[#333] rounded-lg flex items-center justify-between mt-1">
            <p>{fundraising.ctaText}</p>
            <ArrowRightIcon className="w-4 h-4 text-white/70" />
          </Button>
        </div>
        <img
          src={fundraising.imageURLs[0] || '/placeholder.svg'}
          alt={fundraising.name}
          className="rounded-2xl w-[128px] !aspect-square object-cover"
        />
      </div>
    </motion.section>
  )
}

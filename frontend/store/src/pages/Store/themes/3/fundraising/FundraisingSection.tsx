import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, Progress } from '@setia/ui'
import { useStoreState } from '@/state'
import { tracker } from '@/utils/tracker'
import * as motion from 'motion/react-client'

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
      className=" flex flex-col px-6 my-8"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-center mb-6">
          Become a part of the fund
        </h2>
      </div>
      <div
        className="flex gap-4 mb-6"
        onClick={() => {
          setSelectedProduct(fundraising)
        }}
      >
        <img
          src={fundraising.imageURLs[0] || '/placeholder.svg'}
          alt={fundraising.name}
          className="rounded-2xl w-24 aspect-square object-cover"
        />
        <div className="flex flex-col justify-between w-full">
          <h3 className="font-bold text-lg text-black">{fundraising.name}</h3>
          <div className="flex flex-col gap-2 w-full">
            <p className="text-sm text-black">
              {formatDateDDMMYYYY(campaign?.createdAt, 'dd MMM')}
              {campaign?.deadline &&
                `- ${formatDateDDMMYYYY(campaign?.deadline, 'dd MMM yyyy')}`}
            </p>
            <Progress
              value={totalFund / campaign?.amount}
              className="bg-[#73DA7A]"
              containerClassName="bg-[#E9F8E9]"
            />
          </div>
        </div>
      </div>
      <Button
        className="w-full rounded-full"
        size="lg"
        variant="primary"
        style={{
          backgroundColor: '#73DA7A',
        }}
        onClick={() => {
          setSelectedProduct(fundraising)
        }}
      >
        <p className="text-base text-black">{fundraising.ctaText}</p>
      </Button>
    </motion.section>
  )
}

import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, formatIDR, Progress } from '@setia/ui'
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
      className=" flex flex-col px-6 py-6 bg-[#282828] text-white"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-center mb-6">Join the fund!</h2>
      </div>
      <div
        className="flex gap-4 mb-6 relative w-full aspect-[0.743] items-end justify-center pb-4"
        onClick={() => {
          setSelectedProduct(fundraising)
        }}
      >
        <h3 className="font-bold text-lg text-white absolute left-6 top-6 z-10">
          {fundraising.name}
        </h3>

        <img
          src={fundraising.imageURLs[0] || '/placeholder.svg'}
          alt={fundraising.name}
          className="absolute inset-0 rounded-2xl w-full aspect-[0.743] object-cover"
        />
        <div className="flex flex-col justify-center items-center z-10 w-full px-4">
          <div className="w-full bg-white p-4 rounded-xl">
            <div className="flex flex-col gap-2 w-full">
              {campaign?.deadline && (
                <p className="text-sm text-black">
                  Until {formatDateDDMMYYYY(campaign?.deadline, 'dd MMM yyyy')}
                </p>
              )}
              <Progress
                value={(totalFund / campaign?.amount) * 100}
                className="bg-[#A27035]"
                containerClassName="bg-[#e9e9e9]"
              />
              <div className="flex items-center justify-between text-black">
                <div className="flex flex-col">
                  <p className="text-xs text-black/50">Have funded</p>
                  <p className="font-bold text-black">{formatIDR(totalFund)}</p>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs text-black/50 text-end">Target fund</p>
                  <p className="font-bold text-black">
                    {formatIDR(campaign?.amount)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Button
                  variant="secondary"
                  size="lg"
                  className="border border-black rounded-xl"
                  width="full"
                  onClick={() => {
                    setSelectedProduct(fundraising)
                  }}
                >
                  <p className="text-xs text-black">Read More</p>
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  className="rounded-xl bg-[#A27035]"
                  width="full"
                  onClick={() => {
                    setSelectedProduct(fundraising)
                  }}
                >
                  <p className="text-xs text-white font-bold">
                    {fundraising.ctaText || 'Join Fund'}
                  </p>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

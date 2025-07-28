import { useEffect, useRef } from 'react'

import { Button, formatDateDDMMYYYY, formatIDR, Progress } from '@setia/ui'
import { useStoreState } from '@/state'
import { tracker } from '@/utils/tracker'
import * as motion from 'motion/react-client'
import { ProductType } from '@/queries/generated/graphql'

export const QnaSection = () => {
  const { store } = useStoreState()
  const qna = store?.products?.find(
    (product) => product.type === ProductType.Qa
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
              product_id: qna?.ID,
              product_name: qna?.name,
              product_type: qna?.type,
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
  }, [qna?.ID, qna?.name, qna?.type, store?.slug])

  if (!qna) return null

  return (
    <motion.section
      className=" flex flex-col px-6 my-8"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-center mb-6 max-w-[80%] self-center">
          Feel free to ask me anything you'd like!
        </h2>
        <div
          onClick={() => {
            setSelectedProduct(qna)
          }}
          className="self-center w-[120px] aspect-square rounded-full bg-[#73DA7A] flex items-center justify-center"
        >
          <p className="text-base font-semibold text-center text-black">
            Ask me anything
          </p>
        </div>
      </div>
    </motion.section>
  )
}

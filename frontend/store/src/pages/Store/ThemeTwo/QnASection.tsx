import { ProductType, Store_Products } from '@/queries/generated/graphql'
import { useProducts, useStoreState } from '@/state'
import { Button, classNames } from '@setia/ui'
import { tracker } from '@/utils/tracker'
import { useParams } from 'react-router-dom'
import { useEffect, useRef } from 'react'

interface Props {
  avatarURL: string
  qa: Store_Products
}

const QnASection = ({ qa, avatarURL }: Props) => {
  const { slug } = useParams()
  const { setSelectedProduct } = useStoreState()
  const { products } = useProducts()
  const sectionRef = useRef<HTMLElement>(null)

  // Track QnA section view when it appears on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tracker.track('Product View', {
              product_id: qa.ID,
              product_name: qa.name,
              product_type: qa.type,
              creator_slug: slug || '',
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
  }, [qa.ID, qa.name, slug])

  const calendarExists = products.some(
    (product) => product.type === ProductType.Calendar
  )

  return (
    <section
      ref={sectionRef}
      className={classNames(
        'bg-[#282828] w-full px-4 py-6 text-white md:p-8 lg:p-12',
        !calendarExists && ' pb-12 rounded-b-3xl' // if calendar exists, don't add the rounded-b-3xl because calendar is the last product
      )}
    >
      <h3 className="font-semibold text-center text-2xl">Pay to stay slay!</h3>
      <p className="text-base text-center text-white/70">Q&A session</p>

      <div className="flex flex-col gap-4 mt-4 bg-white p-3 rounded-xl md:p-4 border border-[#444444]">
        <div className="flex items-center gap-3">
          <img
            src={avatarURL}
            alt={qa.name}
            width={50}
            height={50}
            className="w-12 h-12 min-w-12 min-h-12 rounded-full object-cover"
          />
          <div>
            <p className="text-base font-bold text-black">{qa?.name}</p>
            <p className="text-xs text-black">{qa?.shortDescription}</p>
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            className="w-full bg-[#a27035] text-white py-2 rounded-xl text-sm font-bold"
            onClick={() => {
              // Track Ask button click
              tracker.track('Product Click', {
                product_id: qa.ID,
                product_name: qa.name,
                product_type: qa.type,
                creator_slug: slug || '',
              })
              setSelectedProduct(qa)
            }}
            size="lg"
          >
            {qa?.ctaText}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default QnASection

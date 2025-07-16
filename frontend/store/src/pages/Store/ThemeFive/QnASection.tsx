import { Store_Products } from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { Button } from '@setia/ui'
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
  const sectionRef = useRef<HTMLDivElement>(null)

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

  return (
    <div ref={sectionRef} className="my-6">
      {/** Content */}
      <div className="mb-6">
        <div className="border-2 border-dashed border-white/30 rounded-2xl p-6 text-white flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-semibold">{qa.name}</h2>
          </div>

          <p className="text-white/70 text-md">{qa.shortDescription}</p>

          <Button
            className="w-full bg-primary-600 text-white text-sm h-12 px-7 py-3 rounded-xl"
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
          >
            <p className="font-semibold">{qa.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default QnASection

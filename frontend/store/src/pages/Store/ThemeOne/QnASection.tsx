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
    <div ref={sectionRef}>
      {/** Header */}
      <div className="px-4 mb-3">
        <div className="bg-[#282828] text-white text-sm text-center py-1.5 rounded-full">
          Paid QnA sessions
        </div>
      </div>

      {/** Title */}
      <div className="px-4 mb-5">
        <h2 className="font-bold mb-4 text-3xl md:mb-6 text-center">
          Pay to stay slay!
        </h2>
      </div>

      {/** Content */}
      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <div className="bg-black rounded-2xl p-6 text-white flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 overflow-hidden rounded-full">
              <img
                src={qa.imageURLs[0] || avatarURL || '/placeholder.svg'}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl font-semibold">{qa.name}</h2>
          </div>

          <p className="text-white/70 text-md">{qa.shortDescription}</p>

          <Button
            className="w-full bg-[#a27035] border border-white text-white text-sm h-12 px-7 py-3 rounded-xl"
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

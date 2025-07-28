import { Store_Products } from '@/queries/generated/graphql'
import { Button } from '@setia/ui'
import { useParams } from 'react-router-dom'
import { useEffect, useRef } from 'react'

interface Props {
  avatarURL: string
  qa: Store_Products
}

const QnASection = ({ qa, avatarURL }: Props) => {
  const { slug } = useParams()
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={sectionRef} className="my-6">
      {/** Content */}
      <div className="mb-6">
        <div className="border-2 border-dashed border-white/30 rounded-2xl p-6 text-white flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-semibold">{qa.name}</h2>
          </div>

          <p className="text-white/70 text-md">{qa.shortDescription}</p>

          <Button className="w-full bg-primary-600 text-white text-sm h-12 px-7 py-3 rounded-xl">
            <p className="font-semibold">{qa.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default QnASection

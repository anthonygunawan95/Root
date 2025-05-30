import { Store_Products } from '@/queries/generated/graphql'
import { useStoreState } from '@/state'
import { Button } from '@setia/ui'

interface Props {
  avatarURL: string
  qa: Store_Products
}

const QnASection = ({ qa, avatarURL }: Props) => {
  const { setSelectedProduct } = useStoreState()

  return (
    <section className="bg-[#282828] w-full px-4 py-6 text-white md:p-8 lg:p-12">
      <h3 className="font-semibold text-center text-2xl">Pay to stay slay!</h3>
      <p className="text-base text-center text-white/70">Paid Q&A session</p>

      <div className="flex items-center gap-3 mt-4 bg-white p-3 rounded-xl md:p-4 border border-[#444444]">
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
          className="w-full mx-3 mt-[-10px] bg-[#a27035] text-white py-2 rounded-xl text-sm font-bold"
          onClick={() => setSelectedProduct(qa)}
          size="lg"
        >
          {qa?.ctaText}
        </Button>
      </div>
    </section>
  )
}

export default QnASection

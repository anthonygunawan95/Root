import { Bookmark, Info } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  formatDateDDMMYYYY,
  Input,
  Progress,
  useToast,
} from '@setia/ui'
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { useFundraisingContributions } from '@/state/store/useFundraisingContributions'
import { useTracking } from '@/state/analytics/useTracking'
import { useStoreState } from '@/state'

interface Props {
  fundraisings: Store_Products[]
}

const formatIDR = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number)
}

const Fundraising = ({ fundraisings }: Props) => {
  const [showAll, setShowAll] = useState(false)

  const filteredFundraisings = fundraisings.filter(
    (fundraising) => fundraising.status === ProductStatus.Active
  )

  const displayFundraisings = showAll
    ? filteredFundraisings
    : filteredFundraisings.slice(0, 3)

  return (
    <div className="flex flex-col bg-black py-4 gap-4 rounded-2xl">
      {displayFundraisings.map((fundraising) => (
        <FundraisingItem key={fundraising.ID} fundraising={fundraising} />
      ))}
      {filteredFundraisings.length > 3 && !showAll && (
        <Button onClick={() => setShowAll(true)}>
          <p className="text-base text-white font-bold">See All</p>
        </Button>
      )}
    </div>
  )
}

const FundraisingItem = ({ fundraising }: { fundraising: Store_Products }) => {
  const campaign = fundraising.campaign

  const amountRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [isAnonymous, setIsAnonymous] = useState(false)

  const totalFund =
    campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0

  // set selected product
  const { setSelectedProduct } = useStoreState()

  const { createContribution, loading } = useFundraisingContributions()
  const { toast } = useToast()

  // track product view
  const { trackProductView } = useTracking()
  useEffect(() => {
    const track = async () => {
      await trackProductView(fundraising.ID)
    }

    if (isOpen) {
      track()
    }
  }, [fundraising, isOpen])

  return (
    <div
      className="bg-[#282828] rounded-2xl overflow-hidden p-4 pt-0 pb-0 relative"
      onClick={() => {
        setSelectedProduct(fundraising)
      }}
    >
      <div className="relative h-[420px]">
        <img
          src={fundraising.imageURLs[0] || '/placeholder.svg'}
          alt={fundraising.name}
          className="absolute inset-0 rounded-2xl h-full w-full object-cover"
        />
        <div className="absolute bottom-2 left-2 right-2 p-4 bg-black rounded-2xl">
          <div className="flex items-center mb-2">
            <h3 className="font-bold text-lg text-white">{fundraising.name}</h3>
          </div>
          <div className="border border-white/10 rounded-xl flex flex-row">
            <div className="border-r border-white/10 w-full flex flex-col px-2 py-2">
              <p className="text-white/70 text-xs">Raised</p>
              <p className="text-[#FCE554] text-base font-bold">
                {formatIDR(totalFund)}
              </p>
            </div>
            <div className="w-full flex flex-col px-2 py-2">
              <p className="text-white/70 text-xs">Goal</p>
              <p className="text-white text-base font-bold">
                {formatIDR(campaign?.amount)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Fundraising

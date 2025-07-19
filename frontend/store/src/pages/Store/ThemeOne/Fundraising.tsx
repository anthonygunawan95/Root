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
import { Store_Products } from '@/queries/generated/graphql'
import { useFundraisingContributions } from '@/state/store/useFundraisingContributions'
import { useTracking } from '@/state/analytics/useTracking'
import { useStoreState } from '@/state'
import { RichTextRenderer } from '@/components/RichTextRenderer'

interface Props {
  fundraising: Store_Products
}

const formatIDR = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number)
}

const Fundraising = ({ fundraising }: Props) => {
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (
      messageRef.current?.value === '' ||
      emailRef.current?.value === '' ||
      amountRef.current?.value === ''
    ) {
      toast({
        title: 'Failed',
        description: 'Please fill in all fields',
        variant: 'destructive',
      })
      return
    }

    await createContribution({
      amount: parseInt(amountRef.current?.value || '0'),
      campaignID: campaign?.ID,
      isAnonymous,
      message: messageRef.current?.value || '',
      userEmail: emailRef.current?.value || '',
    })

    setIsOpen(false)
  }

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
    <div className="bg-[#282828] rounded-2xl overflow-hidden p-6">
      <div className="text-white mb-6">
        <div className="flex items-center mb-2">
          <h3 className="font-bold text-2xl">{fundraising.name}</h3>
        </div>
        <div className="text-xs text-white/70 mb-4">
          <RichTextRenderer content={fundraising.description} />
        </div>

        <div className="flex justify-center">
          <img
            src={fundraising.imageURL || '/placeholder.svg'}
            alt={fundraising.name}
            className="w-full object-cover rounded-xl max-h-[240px]"
          />
        </div>
      </div>

      {campaign && (
        <div className="bg-white rounded-lg p-3">
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <h3 className="font-bold overflow-hidden text-ellipsis whitespace-nowrap">
              {campaign?.title}
            </h3>
            <span className="text-xs text-black-700">
              Until {formatDateDDMMYYYY(campaign?.deadline)}
            </span>
          </div>

          <div className="h-2 md:h-3 bg-[#eaecf0] rounded-full mb-3">
            <Progress value={(totalFund / campaign?.amount) * 100} />
          </div>

          <div className="flex justify-between text-xs mb-4">
            <div>
              <p className="text-black-700">Have Funded</p>
              <p className="font-bold">{formatIDR(totalFund)}</p>
            </div>
            <div className="text-right">
              <p className="text-black-700">Targeted Fund</p>
              <p className="font-bold">{formatIDR(campaign?.amount)}</p>
            </div>
          </div>

          <div className="flex gap-2 md:gap-3 justify-center items-center">
            <Button className="flex items-center justify-center rounded-md px-3 py-2 text-sm md:text-base md:py-3 flex-1 hover:bg-[#f9f9f9] transition-colors">
              More Information
              <img src={'/arrow-right-circle.svg'} className="w-4 h-4 ml-1" />
            </Button>

            <Button
              className="flex items-center justify-center bg-[#a27035] text-white px-3 py-2 text-sm flex-1 hover:bg-[#b88040] transition-colors !h-10 !rounded-xl"
              onClick={() => {
                setSelectedProduct(fundraising)
              }}
            >
              {fundraising?.ctaText}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Fundraising

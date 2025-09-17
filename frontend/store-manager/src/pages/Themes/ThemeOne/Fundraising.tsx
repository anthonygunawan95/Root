import { Bookmark, Info } from 'lucide-react'
import { useRef, useState } from 'react'

import { Button, formatDateDDMMYYYY, Progress } from '@setia/ui'
import { Store_Products } from '@/queries/generated/graphql'
import { renderDescription } from '../utils'
import { withTimestamp } from '@/utils/function'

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
  console.log('fundraising: ', fundraising)
  const campaign = fundraising.campaign
  console.log('campaign: ', campaign)

  const totalFund =
    campaign?.contributions?.reduce((acc, val) => acc + val.amount, 0) || 0
  console.log('totalFund: ', totalFund)

  return (
    <div className="bg-[#282828] rounded-2xl overflow-hidden p-6">
      <div className="text-white mb-6">
        <div className="flex items-center mb-2">
          <h3 className="font-bold text-2xl">{fundraising.name}</h3>
        </div>
        <p className="text-xs text-white/70 mb-4">
          {fundraising.shortDescription}
        </p>

        <div className="flex justify-center">
          <img
            src={withTimestamp(fundraising.imageURLs[0] || '/placeholder.svg')}
            alt={fundraising.name}
            className="w-full object-cover rounded-xl max-h-[240px]"
          />
        </div>
      </div>

      {campaign && (
        <div className="bg-white rounded-lg p-3">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold overflow-hidden text-ellipsis whitespace-nowrap">
              {campaign?.title}
            </h3>
            <span className="text-xs text-black-700">
              Until {formatDateDDMMYYYY(campaign?.deadline)}
            </span>
          </div>

          <div className="h-2 bg-[#eaecf0] rounded-full mb-3">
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

          <div className="flex gap-2 justify-center items-center">
            <Button className="flex items-center justify-center rounded-md px-3 py-2 text-sm flex-1 hover:bg-[#f9f9f9] transition-colors">
              More Information
              <img src={'/arrow-right-circle.svg'} className="w-4 h-4 ml-1" />
            </Button>

            <Button className="flex items-center justify-center bg-[#a27035] text-white px-3 py-2 text-sm flex-1 hover:bg-[#b88040] transition-colors !h-10 !rounded-xl overflow-hidden text-ellipsis whitespace-nowrap">
              <p className="overflow-hidden text-ellipsis whitespace-nowrap">
                {fundraising?.ctaText}
              </p>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Fundraising

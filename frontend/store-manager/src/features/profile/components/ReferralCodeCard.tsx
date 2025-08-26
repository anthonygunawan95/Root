import { Button } from '@setia/ui'
import {
  AlertCircle,
  CheckIcon,
  CopyIcon,
  InfoIcon,
  Share2Icon,
  ShareIcon,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useReferralCode } from '../hooks/useReferralCode'

export const ReferralCodeCard = () => {
  const { getReferralCode, referralCode, loading, error } = useReferralCode()

  useEffect(() => {
    getReferralCode()
  }, [getReferralCode])

  // copy
  const [isCopied, setIsCopied] = useState(false)
  const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    if (referralCode) {
      navigator.clipboard.writeText(
        `https://dashboard.rootnow.online/?code=${referralCode}`
      )
    }
    setIsCopied(true)
    setTimeout(() => {
      setIsCopied(false)
    }, 3000)
  }

  // share
  const handleShare = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    // share to other apps
    if (navigator.share) {
      navigator.share({
        title: 'Share referral code',
        text: 'Share referral code',
        url: `https://dashboard.rootnow.online/?code${referralCode}`,
      })
    }
  }
  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 flex flex-col gap-6 overflow-hidden">
      <div className="flex flex-col gap-4 w-full">
        <div className="text-zinc-800 text-xl font-bold leading-9">
          Referral Code
        </div>
        <div className="rounded-2xl relative h-[200px] bg-primary-300 flex flex-col items-end justify-end p-1">
          <img
            src={'/referral/crown.png'}
            alt="crown"
            className="absolute top-0 right-10"
          />
          <img
            src={'/referral/root-vertical.png'}
            alt="root-vertical"
            className="absolute top-4 right-4"
          />
          <div className="h-full w-full p-4">
            <p className="text-2xl font-semibold text-white">
              EARN 2% INCENTIVES
            </p>
            <p className="text-white">
              for every product sold from your friend.
            </p>
          </div>
          <div className="h-20 z-10 bg-neutral-100 rounded-xl p-6 w-full flex items-center justify-between">
            <div className="w-full">
              <p className="text-3xl text-primary-300 font-bold">
                {loading ? 'LOADING...' : referralCode}
              </p>
            </div>
            <div className="w-full flex items-center justify-end gap-6">
              <Button
                className="bg-white gap-2 text-primary rounded-2xl"
                size="xl"
                onClick={handleCopy}
              >
                {isCopied ? (
                  <CheckIcon className="w-5 h-5 text-primary-300" />
                ) : (
                  <CopyIcon className="w-5 h-5 text-primary-300" />
                )}
                <p className="text-lg text-primary-300">
                  {isCopied ? 'COPIED' : 'COPY'}
                </p>
              </Button>
              <p className="text-lg">or</p>
              <Button
                className="bg-white gap-2 text-primary rounded-2xl"
                size="xl"
                onClick={handleShare}
              >
                <Share2Icon className="w-5 h-5 text-primary-300" />
                <p className="text-lg text-primary-300">SHARE</p>
              </Button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <AlertCircle className="w-5 h-5 fill-neutral-400 text-white" />
          <p>
            More info about Referral Program,{' '}
            <span className="text-primary-300 font-semibold cursor-pointer hover:underline underline-offset-2">
              check here.
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

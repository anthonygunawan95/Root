import { ROUTES } from '@/constants/routes'
import { useStore } from '@/features/store/hooks'
import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import { useWhoami } from '@/hooks/auth/useWhoami'
import { Button, classNames, Input, useToast } from '@setia/ui'
import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export const OnboardingSuccessPage = () => {
  const { store } = useStore()
  const navigate = useNavigate()

  const storeURL = `https://store.rootnow.online/${store?.slug}`

  const { toast } = useToast()
  const handleCopy = () => {
    navigator.clipboard.writeText(storeURL)
    toast({
      title: 'Copied to clipboard',
      description: 'You can now share your store with your friends',
    })
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center fixed inset-0 z-50 bg-primary">
      <img src="/root-white.svg" className="w-48 mb-8" />
      <div className="w-[648px] bg-white rounded-3xl p-8 relative max-h-[500px] overflow-y-auto">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-3xl font-bold text-black mb-2 text-center">
            Your store is ready! 🚀{' '}
          </h2>
          <div className="flex items-center gap-1 mb-6">
            <a
              href={storeURL}
              className="text-black text-center hover:underline underline-offset-2"
              target="_blank"
            >
              {storeURL}
            </a>
            <Button size="icon" className="!p-0 !h-4 !w-4" onClick={handleCopy}>
              <img src="/copy.svg" className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div>
          <p className="text-black font-semibold text-center">What's next?</p>
        </div>
        <div className="flex flex-row gap-4 mt-6">
          <div className="self-stretch px-4 py-5 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-300 inline-flex flex-col justify-start items-center gap-4 overflow-hidden">
            <img className="w-24 h-24" src="/onboarding_theme_icon.svg" />
            <div className="self-stretch flex flex-col justify-start items-center">
              <div className="self-stretch h-6 text-center justify-start text-zinc-800 text-base font-semibold font-['Inter'] leading-relaxed">
                Pick a store theme
              </div>
              <div className="self-stretch text-center justify-start text-zinc-800 text-base font-normal font-['Inter'] leading-relaxed">
                Design it to reflect your colors, layout, and overall vibe.
              </div>
            </div>
            <Button
              size="lg"
              className="self-stretch px-5 py-2.5 bg-green-700 rounded-[39px] inline-flex justify-center items-center gap-1"
              onClick={() => {
                navigate(ROUTES.THEMES)
              }}
            >
              <div className="text-center justify-start text-stone-50 text-sm font-semibold font-['Inter'] leading-normal">
                PICK A THEME
              </div>
            </Button>
          </div>
          <div className="self-stretch px-4 py-5 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-300 inline-flex flex-col justify-start items-center gap-4 overflow-hidden">
            <img className="w-24 h-24" src="/onboarding_product_icon.svg" />
            <div className="self-stretch flex flex-col justify-start items-center">
              <div className="self-stretch h-6 text-center justify-start text-zinc-800 text-base font-semibold font-['Inter'] leading-relaxed">
                Add your first product
              </div>
              <div className="self-stretch text-center justify-start text-zinc-800 text-base font-normal font-['Inter'] leading-relaxed">
                Start with simple like digital product, fundraising, etc.
              </div>
            </div>
            <Button
              size="lg"
              className="self-stretch px-5 py-2.5 bg-green-700 rounded-[39px] inline-flex justify-center items-center gap-1"
              onClick={() => {
                navigate(ROUTES.ADD_PRODUCT)
              }}
            >
              <div className="text-center justify-start text-stone-50 text-sm font-semibold font-['Inter'] leading-normal">
                ADD A PRODUCT
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

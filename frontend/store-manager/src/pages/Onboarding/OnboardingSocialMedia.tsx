import { ROUTES } from '@/constants/routes'
import { useStore, useUpdateStoreProfile } from '@/features/store/hooks'
import { useCreateStore } from '@/features/store/hooks/useCreateStore'
import { useWhoami } from '@/hooks/auth/useWhoami'
import { SocialLinkInputs } from '@/queries/generated/graphql'
import {
  Button,
  classNames,
  Input,
  MultiSelect,
  Switch,
  useToast,
} from '@setia/ui'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface SocialLinkInput {
  platform: string
  username: string
  active: boolean
}

export const OnboardingSocialMediaPage = () => {
  // get store
  const { store, storeLoading } = useStore()

  // convert store's social links to form data
  // note: user's social links are registered when parsing clerk webhook event
  useEffect(() => {
    if (store) {
      // keep this order
      setFormData({
        socials: [
          ...store.user.social_links
            .filter((link) => link.platform === 'instagram')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'tiktok')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'youtube')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'twitter')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'linkedin')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'personal_website')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'personal_website_2')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
          ...store.user.social_links
            .filter((link) => link.platform === 'personal_website_3')
            .map((link) => ({
              id: link.ID,
              platform: link.platform,
              username: link.username,
              isActive: link.isActive,
              isVerified: link.isVerified,
              url: link.url,
            })),
        ],
      })
    }
  }, [store])
  const [formData, setFormData] = useState<SocialLinkInputs>({
    socials: [],
  })

  const handleInputChange = (
    platform: string,
    value: string,
    active: boolean
  ) => {
    if (!active) {
      setErrors({
        ...errors,
        [platform]: undefined,
      })
    }
    setFormData({
      ...formData,
      socials:
        formData.socials?.map((social) =>
          social?.platform === platform
            ? {
                ...social,
                username: value,
                isActive: active,
                id: social.id || '',
              }
            : social
        ) || [],
    })
  }
  const { updateStore, updateStoreLoading } = useUpdateStoreProfile()
  const { toast } = useToast()

  // submit
  const navigate = useNavigate()
  const [errors, setErrors] = useState<{
    instagram?: string
    tiktok?: string
    youtube?: string
    twitter?: string
    linkedin?: string
    personal_website?: string
    personal_website_2?: string
    personal_website_3?: string
  }>()
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!store) return
    if (!formData.socials) return

    e.preventDefault()

    // reset errors state
    setErrors({})
    console.log(formData)

    // check if all active social links are not empty
    var valid = true
    var newErrors: any = {}
    for (const social of formData.socials) {
      if (social?.isActive && social?.username.length === 0) {
        if (social.platform === 'instagram') {
          newErrors.instagram = 'Instagram username is required'
          valid = false
        }
        if (social.platform === 'tiktok') {
          newErrors.tiktok = 'Tiktok username is required'
          valid = false
        }
        if (social.platform === 'youtube') {
          newErrors.youtube = 'Youtube username is required'
          valid = false
        }
        if (social.platform === 'twitter') {
          newErrors.twitter = 'Twitter username is required'
          valid = false
        }
        if (social.platform === 'linkedin') {
          newErrors.linkedin = 'Linkedin username is required'
          valid = false
        }
        if (social.platform === 'personal_website') {
          newErrors.personal_website = 'Personal website is required'
          valid = false
        }
        if (social.platform === 'personal_website_2') {
          newErrors.personal_website_2 = 'Personal website is required'
          valid = false
        }
        if (social.platform === 'personal_website_3') {
          newErrors.personal_website_3 = 'Personal website is required'
          valid = false
        }
      }
    }
    setErrors(newErrors)

    console.log(errors, ' valid: ', valid)
    if (!valid) return

    // update store's social links
    await updateStore({
      storeID: store.ID,
      name: store.name,
      slug: store.slug,
      socials: {
        socials: formData.socials,
      },
      description: store.description || '',
      isActive: store.isActive || true,
    })

    // navigate to home
    navigate(ROUTES.ONBOARDING_PROFILE)
  }

  const getPrefix = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return 'https://instagram.com/'
      case 'tiktok':
        return 'https://tiktok.com/'
      case 'youtube':
        return 'https://youtube.com/'
      case 'twitter':
        return 'https://x.com/'
      case 'linkedin':
        return 'https://linkedin.com/in/'
      case 'personal_website':
        return 'https://'
      default:
        return 'https://'
    }
  }
  const buttonLoading = updateStoreLoading || storeLoading
  const buttonDisabled = buttonLoading

  return (
    <div className="min-h-screen flex flex-col items-center justify-center fixed inset-0 z-50 bg-primary">
      <img src="/root-white.svg" className="w-48 mb-8" />
      <div className="w-[648px] bg-white rounded-3xl p-8 relative max-h-[500px] overflow-y-auto">
        {/** Step */}
        <div className="bg-[#ECFDF3] rounded-full py-1 px-3 absolute top-6 right-6">
          <p className="text-sm text-[#027A48]">2 of 3</p>
        </div>
        <h2 className="text-3xl font-bold text-black mb-2">
          Where can people find you? 👀
        </h2>
        <p className="text-black mb-6">
          Connect with fans easily across all platforms.
        </p>
        <p className="text-black font-semibold">Drop your socials here</p>
        <label htmlFor="email" className="text-sm text-black font-normal mb-2">
          We’ll add these to your store so your audience can connect with you
          easily. All optional!
        </label>
        <form
          className="grid md:grid-cols-1 gap-y-3 mt-4"
          onSubmit={handleSubmit}
        >
          {formData.socials &&
            formData.socials.length > 0 &&
            formData.socials.map(
              (social) =>
                social && (
                  <>
                    <div className="flex flex-row items-center gap-4">
                      <Input
                        width="full"
                        className={classNames(
                          'rounded-xl !text-base',
                          errors?.[social.platform as keyof typeof errors]
                            ? 'border-red-500'
                            : ''
                        )}
                        prefix={getPrefix(social.platform)}
                        inputSize="xl"
                        value={social.username}
                        onChange={(e) => {
                          handleInputChange(
                            social.platform,
                            e.target.value,
                            social.isActive
                          )
                        }}
                        disabled={buttonLoading}
                        prefixClassName="!text-base"
                        prefixIcon={
                          <img
                            src={`/social-icons/${social.platform}.svg`}
                            className="w-6 h-6"
                          />
                        }
                      />
                      <Switch
                        checked={social.isActive}
                        onCheckedChange={(checked) => {
                          handleInputChange(
                            social.platform,
                            social.username,
                            checked
                          )
                        }}
                      />
                    </div>
                    {errors?.[social.platform as keyof typeof errors] && (
                      <p className="text-red-500 text-sm">
                        {errors?.[social.platform as keyof typeof errors]}
                      </p>
                    )}
                  </>
                )
            )}
          <div className="flex flex-row items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <img src="/info.svg" />
              <p className="text-xs text-blue-black-500">
                Don't worry, you can always change this later!
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Button
                className="rounded-full"
                size="lg"
                loading={buttonLoading}
                disabled={buttonDisabled}
                onClick={() => {
                  navigate(ROUTES.ONBOARDING_PROFILE)
                }}
              >
                Skip
              </Button>
              <Button
                variant="primary"
                className="rounded-full"
                type="submit"
                size="lg"
                loading={buttonLoading}
                disabled={buttonDisabled}
              >
                Continue
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

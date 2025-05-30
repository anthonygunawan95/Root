import { socialLinkTypes } from '../constants'
import {
  classNames,
  Input,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useToast,
} from '@setia/ui'
import useProfileForm from '../hooks/useProfileForm'
import { getPrefix } from '../functions'
import { useStore } from '@/features/store/hooks'
import { useEffect, useState } from 'react'

type Props = {
  form: ReturnType<typeof useProfileForm>['form']
  store: ReturnType<typeof useStore>['store']
}

export default function SocialLinkForm({ form, store }: Props) {
  const { toast } = useToast()
  const socials = form.watch('socials') || []
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null)
  const [focusedPlatform, setFocusedPlatform] = useState<string | null>(null)

  const getSocialValue = (platform: string) =>
    socials.find((item) => item.platform === platform) ?? {
      ID: '',
      platform,
      username: '',
      isActive: false,
    }

  const handleInputChange = (
    platform: string,
    field: 'username' | 'isActive',
    value: string | boolean
  ) => {
    const updated = socialLinkTypes.map((type) => {
      const current = getSocialValue(type)
      return type === platform ? { ...current, [field]: value } : current
    })
    form.setValue('socials', updated)
  }

  const handleCopyToClipboard = (platform: string, username: string) => {
    if (!username) return
    navigator.clipboard.writeText(username)
    setCopiedPlatform(platform)
    toast({
      title: 'Copied!',
      description: 'Social link copied to clipboard',
      variant: 'success',
    })
    setTimeout(() => {
      setCopiedPlatform(null)
    }, 2000)
  }

  const handleFocus = (platform: string) => {
    setFocusedPlatform(platform)
    setTimeout(() => {
      setFocusedPlatform(null)
    }, 1000)
  }

  useEffect(() => {
    if (!store?.user?.social_links) return

    const defaultSocials = socialLinkTypes.map((platform) => {
      const match = store.user.social_links.find((s) => s.platform === platform)
      return {
        ID: match?.ID || '',
        platform,
        username: getPrefix(platform) + match?.username || '',
        isActive: match?.isActive || false,
      }
    })

    form.setValue('socials', defaultSocials)
  }, [store?.user?.social_links])

  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <div className="justify-start text-zinc-800 text-xl font-bold leading-9">
          Connect with fans easily across all platforms
        </div>
        <div className="text-base text-zinc-800">
          We'll add these to your store so your audience can connect with you
          easily. All optional!
        </div>

        <div className="space-y-2 w-full">
          {socialLinkTypes.map((platform, idx) => {
            const social = getSocialValue(platform)
            return (
              <div className="flex flex-col gap-1" key={platform}>
                <div className="flex flex-row items-center gap-4">
                  <TooltipProvider delayDuration={0}>
                    <Tooltip open={focusedPlatform === platform}>
                      <TooltipTrigger asChild>
                        <div className="w-full">
                          <Input
                            width="full"
                            className={classNames(
                              'rounded-xl !text-base',
                              form.formState.errors?.socials?.[idx]?.username
                                ? 'border-red-500'
                                : '',
                              social.isActive &&
                                'cursor-pointer hover:bg-gray-50'
                            )}
                            placeholder={getPrefix(platform)}
                            inputSize="xl"
                            value={social.username || ''}
                            onChange={(e) =>
                              handleInputChange(
                                platform,
                                'username',
                                e.target.value
                              )
                            }
                            disabled={!social.isActive}
                            prefixClassName="!text-base text-zinc-800"
                            prefixIcon={
                              <img
                                src={`/social-icons/${platform}.svg`}
                                className="w-6 h-6"
                              />
                            }
                            onClick={() =>
                              social.isActive &&
                              handleCopyToClipboard(
                                platform,
                                social.username || ''
                              )
                            }
                            onFocus={() =>
                              social.isActive && handleFocus(platform)
                            }
                          />
                        </div>
                      </TooltipTrigger>
                      {social.isActive && social.username && (
                        <TooltipContent>
                          <p>
                            {copiedPlatform === platform
                              ? 'Copied!'
                              : 'Click to copy'}
                          </p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                  <Switch
                    checked={social.isActive}
                    onCheckedChange={(checked) =>
                      handleInputChange(platform, 'isActive', checked)
                    }
                  />
                </div>
                {form.formState.errors?.socials?.[idx]?.username && (
                  <p className="text-red-500 text-sm">
                    {form.formState.errors?.socials?.[idx]?.username.message}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

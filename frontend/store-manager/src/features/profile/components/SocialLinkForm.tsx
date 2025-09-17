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
  const whatsapp = form.watch('whatsapp') || {
    id: '',
    number: '',
    isActive: false,
  }
  const email = form.watch('email') || {
    id: '',
    email: '',
    isActive: false,
  }
  const discord = form.watch('discord') || {
    id: '',
    url: '',
    isActive: false,
  }
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null)
  const [focusedPlatform, setFocusedPlatform] = useState<string | null>(null)

  const getSocialValue = (platform: string) =>
    socials.find((item) => item.platform === platform) ?? {
      ID: '',
      platform,
      url: '',
      username: '',
      isActive: false,
    }

  const handleInputChange = (
    platform: string,
    field: 'username' | 'isActive' | 'url' | 'number' | 'email',
    value: string | boolean
  ) => {
    if (platform === 'whatsapp') {
      form.setValue('whatsapp', { ...whatsapp, [field]: value })
      return
    }

    if (platform === 'email') {
      form.setValue('email', { ...email, [field]: value })
      return
    }

    if (platform === 'discord') {
      form.setValue('discord', { ...discord, [field]: value })
      return
    }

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
        url: match?.url || '',
        username: match?.username || '',
        isActive: match?.isActive || false,
      }
    })

    const defaultWhatsapp = store.user.whatsapps[0] || {
      ID: '',
      number: '',
      isActive: false,
    } // TODO: only allow 1 whatsapp for now
    const defaultEmail = store.user.emails[0] || {
      ID: '',
      email: '',
      isActive: false,
    } // TODO: only allow 1 email for now
    const defaultDiscord = store.user.discords[0] || {
      ID: '',
      url: '',
      isActive: false,
    } // TODO: only allow 1 discord for now

    form.setValue('whatsapp', {
      id: defaultWhatsapp?.ID || '',
      number: defaultWhatsapp?.number || '',
      isActive: defaultWhatsapp?.isActive || false,
    })
    form.setValue('email', {
      id: defaultEmail?.ID || '',
      email: defaultEmail?.email || '',
      isActive: defaultEmail?.isActive || false,
    })
    form.setValue('discord', {
      id: defaultDiscord?.ID || '',
      url: defaultDiscord?.url || '',
      isActive: defaultDiscord?.isActive || false,
    })

    form.setValue('socials', defaultSocials)
  }, [
    store?.user?.social_links,
    store?.user?.whatsapps,
    store?.user?.emails,
    store?.user?.discords,
  ])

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
          <div className="flex flex-col gap-1" key="whatsapp">
            <div className="flex flex-row items-center gap-4">
              <TooltipProvider delayDuration={0}>
                <Tooltip open={focusedPlatform === 'whatsapp'}>
                  <TooltipTrigger asChild>
                    <div className="w-full">
                      <Input
                        width="full"
                        className={classNames(
                          'rounded-xl !text-base !pl-[76px]',
                          form.formState.errors?.['whatsapp']?.number
                            ? 'border-red-500'
                            : '',
                          whatsapp.isActive && 'cursor-pointer hover:bg-gray-50'
                        )}
                        inputSize="xl"
                        prefix="+62"
                        value={whatsapp.number || ''}
                        placeholder={'811xxxxxxx'}
                        onChange={(e) =>
                          handleInputChange(
                            'whatsapp',
                            'number',
                            e.target.value
                          )
                        }
                        disabled={!whatsapp.isActive}
                        prefixClassName="!text-base text-zinc-800"
                        prefixIcon={
                          <img
                            src={`/social-icons/whatsapp.svg`}
                            className="w-6 h-6"
                          />
                        }
                        onClick={() =>
                          whatsapp.isActive &&
                          handleCopyToClipboard(
                            'whatsapp',
                            whatsapp.number || ''
                          )
                        }
                        onFocus={() =>
                          whatsapp.isActive && handleFocus('whatsapp')
                        }
                      />
                    </div>
                  </TooltipTrigger>
                  {whatsapp.isActive && whatsapp.number && (
                    <TooltipContent>
                      <p>
                        {copiedPlatform === 'whatsapp'
                          ? 'Copied!'
                          : 'Click to copy'}
                      </p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
              <Switch
                checked={whatsapp.isActive}
                onCheckedChange={(checked) =>
                  handleInputChange('whatsapp', 'isActive', checked)
                }
              />
            </div>
            {form.formState.errors?.['whatsapp']?.number && (
              <p className="text-red-500 text-sm">
                {form.formState.errors?.whatsapp?.number.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1" key="email">
            <div className="flex flex-row items-center gap-4">
              <TooltipProvider delayDuration={0}>
                <Tooltip open={focusedPlatform === 'email'}>
                  <TooltipTrigger asChild>
                    <div className="w-full">
                      <Input
                        width="full"
                        className={classNames(
                          'rounded-xl !text-base',
                          form.formState.errors?.['email']?.email
                            ? 'border-red-500'
                            : '',
                          email.isActive && 'cursor-pointer hover:bg-gray-50'
                        )}
                        inputSize="xl"
                        value={email.email || ''}
                        placeholder={'hello@rootnow.online'}
                        onChange={(e) =>
                          handleInputChange('email', 'email', e.target.value)
                        }
                        disabled={!email.isActive}
                        prefixClassName="!text-base text-zinc-800"
                        prefixIcon={
                          <img
                            src={`/social-icons/email.svg`}
                            className="w-6 h-6"
                          />
                        }
                        onClick={() =>
                          email.isActive &&
                          handleCopyToClipboard('email', email.email || '')
                        }
                        onFocus={() => email.isActive && handleFocus('email')}
                      />
                    </div>
                  </TooltipTrigger>
                  {email.isActive && email.email && (
                    <TooltipContent>
                      <p>
                        {copiedPlatform === 'email'
                          ? 'Copied!'
                          : 'Click to copy'}
                      </p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
              <Switch
                checked={email.isActive}
                onCheckedChange={(checked) =>
                  handleInputChange('email', 'isActive', checked)
                }
              />
            </div>
            {form.formState.errors?.['email']?.email && (
              <p className="text-red-500 text-sm">
                {form.formState.errors?.email?.email.message}
              </p>
            )}
          </div>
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
                              form.formState.errors?.socials?.[idx]?.url
                                ? 'border-red-500'
                                : '',
                              social.isActive &&
                                'cursor-pointer hover:bg-gray-50'
                            )}
                            inputSize="xl"
                            value={social.url || ''}
                            placeholder={getPrefix(platform)}
                            onChange={(e) =>
                              handleInputChange(platform, 'url', e.target.value)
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
                              handleCopyToClipboard(platform, social.url || '')
                            }
                            onFocus={() =>
                              social.isActive && handleFocus(platform)
                            }
                          />
                        </div>
                      </TooltipTrigger>
                      {social.isActive && social.url && (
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
                {form.formState.errors?.socials?.[idx]?.url && (
                  <p className="text-red-500 text-sm">
                    {form.formState.errors?.socials?.[idx]?.url.message}
                  </p>
                )}
              </div>
            )
          })}
          <div className="flex flex-col gap-1" key="discord">
            <div className="flex flex-row items-center gap-4">
              <TooltipProvider delayDuration={0}>
                <Tooltip open={focusedPlatform === 'discord'}>
                  <TooltipTrigger asChild>
                    <div className="w-full">
                      <Input
                        width="full"
                        className={classNames(
                          'rounded-xl !text-base',
                          form.formState.errors?.['discord']?.url
                            ? 'border-red-500'
                            : '',
                          discord.isActive && 'cursor-pointer hover:bg-gray-50'
                        )}
                        inputSize="xl"
                        value={discord.url || ''}
                        placeholder={'https://discord.gg/your-discord-server'}
                        onChange={(e) =>
                          handleInputChange('discord', 'url', e.target.value)
                        }
                        disabled={!discord.isActive}
                        prefixClassName="!text-base text-zinc-800"
                        prefixIcon={
                          <img
                            src={`/social-icons/discord.svg`}
                            className="w-6 h-6"
                          />
                        }
                        onClick={() =>
                          whatsapp.isActive &&
                          handleCopyToClipboard('discord', discord.url || '')
                        }
                        onFocus={() =>
                          discord.isActive && handleFocus('discord')
                        }
                      />
                    </div>
                  </TooltipTrigger>
                  {discord.isActive && discord.url && (
                    <TooltipContent>
                      <p>
                        {copiedPlatform === 'discord'
                          ? 'Copied!'
                          : 'Click to copy'}
                      </p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
              <Switch
                checked={discord.isActive}
                onCheckedChange={(checked) =>
                  handleInputChange('discord', 'isActive', checked)
                }
              />
            </div>
            {form.formState.errors?.['discord']?.url && (
              <p className="text-red-500 text-sm">
                {form.formState.errors?.discord?.url.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

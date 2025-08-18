import { ROUTES } from '@/constants/routes'
import { useCreateStore } from '@/features/store/hooks/useCreateStore'
import { useWhoami } from '@/hooks/auth/useWhoami'
import { Button, classNames, Input, MultiSelect, useToast } from '@setia/ui'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const OnboardingStorePage = () => {
  const { data, loading, error } = useWhoami()

  const [formData, setFormData] = useState<{
    categories: string[]
    name: string
    storeURL: string
    others: string
  }>({
    categories: [],
    name: '',
    storeURL: '',
    others: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    if (name === 'name') {
      const slug = value.toLowerCase().replace(/ /g, '-')
      setFormData({ ...formData, [name]: value, storeURL: slug })
      return
    }
    setFormData({ ...formData, [name]: value })
  }

  const {
    createStore,
    checkStoreSlugAvailability,
    getStoreCategories,
    storeCategories,
    loadingCheckingStoreSlug,
    loadingStoreCategories,
  } = useCreateStore()
  const { toast } = useToast()
  useEffect(() => {
    getStoreCategories()
  }, [])

  // convert store categories to options
  const storeCategoryOptions = useMemo(() => {
    if (!storeCategories?.categories) return []

    // Create array of categories
    const categories = storeCategories.categories.map((category) => ({
      label: category.displayValue,
      value: category.value,
    }))

    // Sort to put "others" at the end
    return categories.sort((a, b) => {
      if (a.value === 'others') return 1
      if (b.value === 'others') return -1
      return 0
    })
  }, [storeCategories])

  // submit
  const navigate = useNavigate()
  const [errors, setErrors] = useState<{
    storeURL?: string
  }>({
    storeURL: undefined,
  })
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log(formData)

    // check if storeURL is already taken
    const isAvailable = await checkStoreSlugAvailability(formData.storeURL)
    if (!isAvailable) {
      toast({
        title: 'Store URL already taken',
        description: 'Please try a different store URL',
      })
      setErrors({ ...errors, storeURL: 'Store URL already taken' })
      return
    }

    // update profile
    const data: any = {
      name: formData.name,
      description: '',
      slug: formData.storeURL,
      categories: formData.categories,
    }
    if (formData.categories.includes('others')) {
      data.categories = [formData.others]
      formData.categories = [formData.others]
    }
    await createStore({
      name: formData.name,
      description: '',
      slug: formData.storeURL,
      categories: formData.categories,
    })

    // navigate to home
    navigate(ROUTES.ONBOARDING_SOCIALS)
  }

  const buttonLoading = loadingCheckingStoreSlug || loadingStoreCategories
  const buttonDisabled =
    formData.categories.length === 0 ||
    formData.name === '' ||
    formData.storeURL === ''

  return (
    <div className="min-h-screen overflow-y-auto flex flex-col items-center justify-center inset-0 z-50 bg-primary py-8">
      <img src="/root-white.svg" className="w-48 mb-8" />
      <div className="w-[648px] bg-white rounded-3xl p-8 relative">
        {/** Step */}
        <div className="bg-[#ECFDF3] rounded-full py-1 px-3 absolute top-6 right-6">
          <p className="text-sm text-[#027A48]">1 of 3</p>
        </div>
        <h2 className="text-3xl font-bold text-black mb-2">
          Hi 👋, what do you create?
        </h2>
        <p className="text-black mb-4">
          Pick the vibe that fits you best. This helps us make your store feel
          like you.
        </p>
        <form className="grid md:grid-cols-1 gap-y-0" onSubmit={handleSubmit}>
          <div className="mb-4">
            <p className="text-black font-semibold">Choose your category</p>
            <label
              htmlFor="email"
              className="text-sm text-black font-normal mb-2"
            >
              You can pick more than one.
            </label>
            <MultiSelect
              options={storeCategoryOptions || []}
              size="xl"
              optionsDisabled={
                formData.categories.length >= 3
                  ? storeCategoryOptions
                      ?.map((option) => option.value)
                      .filter(
                        (value) =>
                          !formData.categories.includes(value) &&
                          value !== 'others'
                      )
                  : []
              }
              value={formData.categories}
              className="rounded-xl mt-2 text-base"
              onChange={(value) => {
                // If others is being selected, reset all categories and only set others
                if (value.includes('others')) {
                  setFormData({
                    ...formData,
                    categories: ['others'],
                    others: '',
                  })
                  return
                }

                // If trying to select more than 3 categories, keep only the first 3
                if (value.length > 3) {
                  value = value.slice(0, 3)
                }

                setFormData({ ...formData, categories: value, others: '' })
              }}
              placeholder="Select Category"
            />
          </div>
          <div
            className={classNames(
              'mb-4',
              !formData.categories.includes('others') && 'hidden'
            )}
          >
            <label htmlFor="others" className="text-black font-semibold mb-2">
              Others
            </label>
            <Input
              type="others"
              name="others"
              value={formData.others}
              id="others"
              inputSize="xl"
              className="mt-2 !text-base block w-full rounded-xl border-neutral-300 shadow-sm focus:border-primary focus:ring-primary focus:ring-opacity-50"
              placeholder="Please specify your niche"
              onChange={handleInputChange}
            />
          </div>
          <div className="mb-4">
            <p className="text-black font-semibold">Give your store a name</p>
            <label
              htmlFor="name"
              className="text-sm text-black font-normal mb-2"
            >
              Give your store a name your audience will remember.
            </label>
            <Input
              type="name"
              name="name"
              value={formData.name}
              id="name"
              inputSize="xl"
              className="mt-2 !text-base block w-full rounded-xl border-neutral-300 shadow-sm focus:border-primary focus:ring-primary focus:ring-opacity-50"
              placeholder="Example: Andra Review, FitWithRani, BelajarBareng, The DIY Space"
              onChange={handleInputChange}
            />
          </div>
          <div className="mb-4 flex flex-col gap-2">
            <label htmlFor="storeURL" className="text-black font-semibold">
              Store URL
            </label>
            <Input
              type="storeURL"
              name="storeURL"
              value={formData.storeURL}
              id="storeURL"
              inputSize="xl"
              className={classNames(
                'w-full !text-base rounded-xl border-neutral-300 shadow-sm focus:border-primary focus:ring-primary focus:ring-opacity-50 flex items-center justify-center !pl-[171px] mb-0.5',
                errors.storeURL && 'border-red-500'
              )}
              errorMessage={errors.storeURL}
              placeholder="your-store-name"
              prefix="store.rootnow.online/"
              onChange={handleInputChange}
              prefixClassName="!text-base text-black"
            />
          </div>
          <div className="flex flex-row items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <img src="/info.svg" />
              <p className="text-xs text-blue-black-500">
                Don't worry, you can always change this later!
              </p>
            </div>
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
        </form>
      </div>
    </div>
  )
}

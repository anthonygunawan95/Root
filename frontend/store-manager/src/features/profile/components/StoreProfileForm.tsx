import {
  Button,
  MultiSelectFormField,
  TextAreaFormField,
  TextFormField,
  toast,
} from '@setia/ui'
import useProfileForm from '../hooks/useProfileForm'
import { useCategoriesQuery } from '@/queries/generated/graphql'
import { useEffect, useMemo, useRef } from 'react'
import { useStore } from '@/features/store/hooks'
import { Copy } from 'lucide-react'

type Props = {
  form: ReturnType<typeof useProfileForm>['form']
  store: ReturnType<typeof useStore>['store']
}

export default function StoreProfileForm({ form, store }: Props) {
  const categories = form.watch('categories')
  const initializedRef = useRef(false)

  const { data: categoriesData } = useCategoriesQuery()

  const categoriesOptions = useMemo(() => {
    if (!categoriesData?.categories) return []

    return categoriesData.categories
      .map((category) => ({
        label: category.displayValue,
        value: category.value,
      }))
      .sort((a, b) =>
        a.value === 'others' ? 1 : b.value === 'others' ? -1 : 0
      )
  }, [categoriesData])

  const onSlugChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Remove any characters that aren't URL safe
    const sanitizedSlug = event.target.value
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '') // Remove characters not allowed in slugs
    form.setValue('slug', sanitizedSlug)
  }

  const onCopySlug = () => {
    navigator.clipboard.writeText(
      'https://store.rootnow.online/' + form.getValues('slug')
    )
    toast({
      title: 'Store URL copied to clipboard',
    })
  }

  useEffect(() => {
    if (store && categoriesOptions.length > 0 && !initializedRef.current) {
      const selectedCategories = store.store_categories.map((c) => c.category)

      if (
        selectedCategories.length === 1 &&
        !categoriesOptions.find((cat) => cat.value === selectedCategories[0])
      ) {
        form.setValue('categories', ['others'])
        form.setValue('others', selectedCategories[0] ?? '')
      } else {
        form.setValue('categories', selectedCategories)
        form.setValue('others', '')
      }

      form.setValue('storeName', store.name)
      form.setValue('slug', store.slug)
      form.setValue('tagline', store.tagline || '')

      initializedRef.current = true
    }
  }, [store, categoriesOptions, form])

  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 flex flex-col gap-6 overflow-hidden">
      <div className="flex flex-col gap-4 w-full">
        <div className="text-zinc-800 text-xl font-bold leading-9">
          Make your store feel like you
        </div>
        <div className="space-y-6 w-full">
          <MultiSelectFormField
            name="categories"
            label="Choose your category"
            labelClassName="text-zinc-800 text-base font-semibold leading-relaxed"
            descriptionClassName="text-zinc-800 text-sm font-normal leading-relaxed"
            description="You can pick more than one"
            placeholder="Select categories"
            width="full"
            onChangeFieldValue={(value) => {
              if (value.includes('others')) {
                form.setValue('categories', ['others'])
              } else {
                form.setValue('categories', value)
                form.setValue('others', '')
              }
            }}
            items={categoriesOptions}
          />

          {categories?.includes('others') && (
            <TextFormField
              name="others"
              label="Others"
              labelClassName="text-zinc-800 text-base font-semibold leading-relaxed"
              descriptionClassName="text-zinc-800 text-sm font-normal leading-relaxed"
              placeholder="Please specify your niche"
              width="full"
            />
          )}

          <TextFormField
            name="storeName"
            label="Give your store a name"
            description="Give your store a name your audience will remember."
            labelClassName="text-zinc-800 text-base font-semibold leading-relaxed"
            descriptionClassName="text-zinc-800 text-sm font-normal leading-relaxed"
            placeholder="Example: Andra Review, FitWithRani, BelajarBareng, The DIY Space"
            width="full"
          />

          <div className="relative">
            <TextFormField
              name="slug"
              label="Store URL"
              labelClassName="text-zinc-800 text-base font-semibold leading-relaxed"
              descriptionClassName="text-zinc-800 text-sm font-normal leading-relaxed"
              placeholder="your-store-name"
              width="full"
              prefix="store.rootnow.online/"
              className="pr-[45px]"
              prefixClassName="text-zinc-800 text-base leading-relaxed"
              onChangeFieldValue={onSlugChange}
            />
            <Button
              variant="ghost"
              type="button"
              className="absolute border-0 right-0 bg-transparent top-[40px]"
              onClick={onCopySlug}
            >
              <Copy className="w-5 h-5 text-primary" />
            </Button>
          </div>

          <TextFormField
            name="tagline"
            label="Give your store a tagline"
            labelClassName="text-zinc-800 text-base font-semibold leading-relaxed"
            descriptionClassName="text-zinc-800 text-sm font-normal leading-relaxed"
            placeholder="Tagline"
            width="full"
          />

          <TextAreaFormField
            name="description"
            label="Give your store a description"
            labelClassname="text-zinc-800 text-base font-semibold leading-relaxed"
            descriptionClassName="text-zinc-800 text-sm font-normal leading-relaxed"
            placeholder="Description"
          />
        </div>
      </div>
    </div>
  )
}

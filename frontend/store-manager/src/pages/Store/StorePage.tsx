import {
  AcademicCapIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  LockClosedIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline'
import { useToast } from '@setia/ui'
import { useState } from 'react'
import { StoreForm } from './EditStoreProfileForm'
import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import NoStore from '@/features/store/components/NoStore'
import ProductList from '@/features/products/components/ProductList'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { useStore, useUpdateStoreProfile } from '@/features/store/hooks'
import { Store_Products } from '@/queries/generated/graphql'

export default function StorePage() {
  // toast
  const { toast } = useToast()

  // store
  const { store, storeError, storeLoading, refetchStore } = useStore()

  // render product type logo
  const renderProductTypeLogo = (type: string) => {
    if (type === 'calendar') {
      return <CalendarDaysIcon className="h-12 w-12" />
    } else if (type === 'qa') {
      return <QuestionMarkCircleIcon className="h-12 w-12" />
    } else if (type === 'chat') {
      return <ChatBubbleLeftRightIcon className="h-12 w-12" />
    } else if (type === 'content') {
      return <LockClosedIcon className="h-12 w-12" />
    } else if (type === 'course') {
      return <AcademicCapIcon className="h-12 w-12" />
    }
  }

  // edit store
  const [loading, setLoading] = useState(false)
  const { uploadProfilePicture } = useUploadImage()
  const { updateStore, updateStoreError, updateStoreLoading } =
    useUpdateStoreProfile()
  const [isEditStoreFormOpen, setIsEditStoreFormOpen] = useState(false)
  const onClickEditStore = () => {
    setIsEditStoreFormOpen(true)
  }
  const onSubmitEditStore = async (store: StoreForm) => {
    setLoading(true)
    // console.log("edit: ", store);

    // update store
    var success: boolean = false
    try {
      await updateStore({
        storeID: store.ID,
        description: store.description || undefined,
        imageUrl: store.user.user_profiles[0]?.avatarURL || undefined,
        isActive: store.isActive,
        name: store.name,
        slug: store.slug,
        socials: {
          socials: store.user.social_links.map((link) => ({
            id: link.ID,
            platform: link.platform,
            url: link.url,
            username: link.username,
            isActive: link.isActive,
          })),
        },
      })
      success = true
    } catch (error) {
      console.error('error updating store: ', error)
      setLoading(false)
      toast({
        title: 'Error updating store',
        description: 'Please try again. Error code: 8',
      })
      return
    }

    // if imageURL is a file, upload it
    if (store.imageFile) {
      try {
        const fileURL = await uploadProfilePicture(store.imageFile)
      } catch (error) {
        console.error('error uploading image: ', error)
        setLoading(false)
        toast({
          title: 'Error updating store',
          description: 'Please try again. Error code: 7',
        })
        return
      }
    }

    if (success) {
      setIsEditStoreFormOpen(false)
      refetchStore()
      setLoading(false)
      toast({
        title: 'Store updated successfully',
        description: 'Your store has been updated successfully',
      })
    }
  }

  if (storeLoading)
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-white">
        <LoadingSpinner className="h-10 w-10" />
      </div>
    )

  if (!store) return <NoStore />

  return (
    <div className="h-full w-full">
      <ProductList
        products={store.products as Store_Products[]}
        name={store.user.fullName.split(' ')[0]}
      />
    </div>
  )
}

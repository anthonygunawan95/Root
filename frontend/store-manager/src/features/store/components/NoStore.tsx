import { Button, useToast } from '@setia/ui'
import { PlusIcon } from 'lucide-react'
import { CreateStoreForm } from './CreateStoreForm'
import { useState } from 'react'
import { useCreateStore } from '../hooks/useCreateStore'
import { useUploadImage } from '../hooks/useUploadImage'
import { useApolloClient } from '@apollo/client'

export default function NoStore() {
  const client = useApolloClient()

  const { toast } = useToast()

  // create store form
  const [isCreateStoreFormOpen, setIsCreateStoreFormOpen] = useState(false)
  const { createStore } = useCreateStore()

  const [loading, setLoading] = useState(false)
  const { loading: uploadImageLoading, uploadProfilePicture } = useUploadImage()
  const onSubmitCreateStore = async (store: {
    name: string
    description: string
    slug: string
    imageFile?: File
    categories: string[]
  }) => {
    setLoading(true)
    console.log('create store: ', store)
    await createStore(store)

    // if imageFile is a file, upload it
    if (store.imageFile) {
      try {
        const fileURL = await uploadProfilePicture(store.imageFile)
      } catch (error) {
        console.error('error uploading image: ', error)
        setLoading(false)
        toast({
          title: 'Error creating store',
          description: 'Please try again. Error code: 9',
        })
        return
      }
    }

    toast({
      title: 'Store created successfully',
      description: 'Your store has been created successfully',
    })
    setIsCreateStoreFormOpen(false)
    setTimeout(async () => {
      await client.refetchQueries({ include: ['storeDetails'] })
    }, 500)
  }

  return (
    <div className="h-full w-full bg-white">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">My Store</h2>
      </div>
      <div className="p-6 flex flex-col items-center justify-center">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-foreground mb-2">
            No Store Found
          </h3>
          <p className="text-neutral-500">
            Create your first store to get started
          </p>
        </div>
        <Button
          variant="primary"
          className="!rounded-lg flex items-center justify-center gap-2"
          size="xl"
          onClick={() => setIsCreateStoreFormOpen(true)}
        >
          <PlusIcon className="w-6 h-6" strokeWidth={2} />
          <p className="text-base text-white font-bold">Create New Store</p>
        </Button>
      </div>

      {/** Create store form */}
      <CreateStoreForm
        open={isCreateStoreFormOpen}
        onOpenChange={(value: boolean) => setIsCreateStoreFormOpen(value)}
        onSubmit={onSubmitCreateStore}
        loading={loading || uploadImageLoading}
      />
    </div>
  )
}

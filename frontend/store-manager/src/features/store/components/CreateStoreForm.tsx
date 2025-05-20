import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  EditIcon,
  Input,
  TooltipButton,
  classNames,
} from '@setia/ui'
import { ImageIcon } from 'lucide-react'
import { useState } from 'react'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (store: {
    name: string
    description: string
    slug: string
    imageFile?: File
    categories: string[]
  }) => void
  loading?: boolean
}

export const CreateStoreForm = (props: Props) => {
  const { open, onOpenChange, onSubmit, loading } = props
  const [formStore, setFormStore] = useState({
    name: '',
    description: '',
    slug: '',
    categories: [],
  })

  // image upload
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('handle file change')
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleSubmit = () => {
    if (!formStore.name || !formStore.slug) {
      return
    }
    onSubmit({ ...formStore, imageFile: selectedFile || undefined })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Create Store</DialogTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2 flex flex-row gap-4">
            <div>
              <Input
                id="image-upload"
                type="file"
                inputSize="lg"
                width="full"
                accept=".png,.jpg,.jpeg"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    if (file.size > 5 * 1024 * 1024) {
                      alert(
                        'File size exceeds 5MB limit. Please select a smaller file.'
                      )
                      e.target.value = ''
                    } else {
                      handleFileChange(e)
                    }
                  }
                }}
                className="hidden"
              />
              <Button
                className="group h-auto !p-0 relative"
                disabled={loading}
                onClick={() => document.getElementById('image-upload')?.click()}
              >
                <div className="relative">
                  {selectedFile ? (
                    <img
                      src={URL.createObjectURL(selectedFile)}
                      className="h-24 w-24 rounded-lg"
                    />
                  ) : (
                    <ImageIcon className="h-24 w-24 rounded-lg" />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                  <EditIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 font-bold text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                </div>
              </Button>
            </div>
            <div className="flex flex-col items-start justify-center">
              <p className="text-base mb-0">
                You can upload image for your store
              </p>
              <p className="text-sm text-neutral-500">
                max. 5MB (accepts .png, .jpg, .jpeg)
              </p>
            </div>
          </div>
          <div className="col-span-2">
            <p className="text-base mb-1">Store Name</p>
            <Input
              value={formStore.name}
              inputSize="lg"
              width="full"
              onChange={(e) => {
                setFormStore({ ...formStore, name: e.target.value })
              }}
              disabled={loading}
              placeholder="Enter your store name"
            />
          </div>
          <div className="col-span-2">
            <div className="flex flex-row items-center gap-1 mb-1">
              <p className="text-base mb-0">Store URL</p>
              <TooltipButton>
                <p>
                  Your store URL will be{' '}
                  <span className="font-semibold text-blue-500">
                    https://store.rootnow.online/
                    {formStore.slug === '' ? 'your-store-url' : formStore.slug}
                  </span>
                </p>
              </TooltipButton>
            </div>
            <Input
              value={formStore.slug}
              inputSize="lg"
              width="full"
              prefix="https://store.rootnow.online/"
              onChange={(e) => {
                setFormStore({ ...formStore, slug: e.target.value })
              }}
              disabled={loading}
              placeholder="your-store-name"
            />
          </div>
          <div className="col-span-2 w-full">
            <p className="text-base mb-1">Description</p>
            <textarea
              value={formStore.description}
              onChange={(e) => {
                setFormStore({ ...formStore, description: e.target.value })
              }}
              className="w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300"
              rows={5}
              disabled={loading}
              placeholder="Describe your store in a few sentences"
            />
          </div>
          <div className="col-span-2 w-full flex flex-col gap-2">
            <Button
              variant="primary"
              width="full"
              size="xl"
              onClick={handleSubmit}
              disabled={loading || !formStore.name || !formStore.slug}
              loading={loading}
            >
              <p className="text-lg">Create Store</p>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

import { ROUTES } from '@/constants/routes'
import { useStore } from '@/features/store/hooks'
import { useUploadImage } from '@/features/store/hooks/useUploadImage'
import { useWhoami } from '@/hooks/auth/useWhoami'
import { Button, classNames, Input, useToast } from '@setia/ui'
import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export const OnboardingProfilePage = () => {
  const [formData, setFormData] = useState<{
    imageURL: File | string | null
  }>({
    imageURL: null,
  })
  const [error, setError] = useState<string | null>(null)

  const { store, storeLoading } = useStore()
  useEffect(() => {
    if (store) {
      setFormData({
        imageURL: store.user.user_profiles[0].avatarURL
          ? store.user.user_profiles[0].avatarURL
          : null,
      })
    }
  }, [store])

  const { uploadProfilePicture, loading: loadingUploadProfilePicture } =
    useUploadImage()

  // submit
  const navigate = useNavigate()
  const { toast } = useToast()
  const handleSubmit = async (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault()
    console.log(formData)

    // update profile
    if (formData.imageURL && formData.imageURL instanceof File) {
      const imageURL = await uploadProfilePicture(formData.imageURL)
      if (!imageURL) {
        toast({
          title: 'Failed to upload profile picture',
          description: 'Please try again',
        })
        setError('Failed to upload profile picture')
        return
      }
    }

    // navigate to home
    navigate(ROUTES.ONBOARDING_SUCCESS)
  }

  const buttonLoading = loadingUploadProfilePicture || storeLoading
  const buttonDisabled = buttonLoading || !formData.imageURL

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    setError(null)
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      setFormData({ ...formData, imageURL: file })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const file = e.target.files?.[0]
    if (file) {
      // check if file is image and less than 5 MB
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB')
        return
      }
      setFormData({ ...formData, imageURL: file })
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center fixed inset-0 z-50 bg-primary">
      <img src="/root-white.svg" className="w-48 mb-8" />
      <div className="w-[648px] bg-white rounded-3xl p-8 relative max-h-[500px] overflow-y-auto">
        {/** Step */}
        <div className="bg-[#ECFDF3] rounded-full py-1 px-3 absolute top-6 right-6">
          <p className="text-sm text-[#027A48]">3 of 3</p>
        </div>
        <h2 className="text-3xl font-bold text-black mb-2">
          Show your face (or Logo 😎)
        </h2>
        <p className="text-black mb-6">
          Build trust at first glance, adding your photo or logo helps customers
          feel connected.{' '}
        </p>
        <p className="text-black font-semibold">Add a profile image</p>
        <label htmlFor="email" className="text-sm text-black font-normal mb-2">
          A clear photo or recognizable logo works best.
        </label>

        <div
          className={classNames(
            'relative w-full rounded-xl flex cursor-pointer overflow-hidden group hover:opacity-70 transition-all duration-150 my-6 max-w-[300px] max-h-[300px]'
          )}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          {formData.imageURL ? (
            <>
              <img
                src={
                  formData.imageURL instanceof File
                    ? URL.createObjectURL(formData.imageURL)
                    : formData.imageURL
                }
                alt="Preview"
                className="object-cover rounded-xl w-full max-w-[300px] max-h-[300px] aspect-square"
              />
              <Button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setFormData({ ...formData, imageURL: null })
                }}
                className="absolute top-2 right-2 bg-black-50 p-2.5 rounded-xl shadow hover:opacity-80 transition-all"
              >
                <X className="w-4 h-4 text-gray-500" />
              </Button>
            </>
          ) : (
            <div
              className={classNames(
                'h-full w-full rounded-xl border-2 border-dashed border-primary flex max-w-[300px] max-h-[300px] relative',
                error && 'border-red-500'
              )}
            >
              <img
                src="/img/upload_product_bg.svg"
                className="h-full w-full max-w-[300px] max-h-[300px]"
              />
              <img
                src="/img/upload_product_center.svg"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[300px] max-h-[300px]"
              />
            </div>
          )}
        </div>

        <input
          type="file"
          accept="image/png, image/jpeg"
          className="hidden"
          ref={fileInputRef}
          onChange={handleInputChange}
        />

        {/* Display error message if validation fails */}
        {error && (
          <p className="text-sm text-red-500 font-medium mt-2">{error}</p>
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
              disabled={buttonDisabled}
              onClick={() => {
                navigate(ROUTES.ONBOARDING_SUCCESS)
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
              onClick={handleSubmit}
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

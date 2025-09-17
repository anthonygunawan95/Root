import { Controller } from 'react-hook-form'
import { Button, classNames } from '@setia/ui'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import useProfileForm from '../hooks/useProfileForm'
import { useStore } from '@/features/store/hooks'
import { withTimestamp } from '@/utils/function'

type Props = {
  form: ReturnType<typeof useProfileForm>['form']
  store: ReturnType<typeof useStore>['store']
}

export default function AvatarForm({ form, store }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      form.setValue('avatarURL', file)
    }
  }

  useEffect(() => {
    if (store?.user?.user_profiles[0].avatarURL) {
      form.setValue('avatarURL', store?.user?.user_profiles[0].avatarURL)
    }
  }, [store])

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-3">
      <div className="self-stretch flex flex-col justify-start items-start gap-1">
        <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
          Upload
        </div>
        <div className="flex flex-col justify-start">
          <span className="text-gray-500 text-base leading-relaxed">
            <b>Profile Image</b>
          </span>
          <span className="text-gray-500 text-base leading-relaxed">
            (PNG, JPG, JPEG max 5MB)
          </span>
        </div>
      </div>
      <Controller
        name="avatarURL"
        control={form.control}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <>
            <div
              className={classNames(
                'relative w-full rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group hover:opacity-70 transition-all duration-150'
              )}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              {value ? (
                <>
                  <img
                    src={
                      value instanceof File
                        ? URL.createObjectURL(value)
                        : withTimestamp(value)
                    }
                    alt="Preview"
                    className="object-cover rounded-xl w-full aspect-square"
                  />
                  <Button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onChange(null)
                    }}
                    className="absolute top-2 right-2 bg-black-50 p-2.5 rounded-xl shadow hover:opacity-80 transition-all"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </Button>
                </>
              ) : (
                <div className="h-full w-full rounded-xl border-2 border-dashed border-primary flex items-center justify-center">
                  <img
                    src="/img/upload_product_bg.svg"
                    className="h-full w-full"
                  />
                  <img
                    src="/img/upload_product_center.svg"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
              )}
            </div>

            <input
              type="file"
              accept="image/png, image/jpeg"
              className="hidden"
              ref={fileInputRef}
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) onChange(file)
              }}
            />

            {/* Display error message if validation fails */}
            {error && (
              <p className="text-sm text-red-500 font-medium mt-2">
                {error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  )
}

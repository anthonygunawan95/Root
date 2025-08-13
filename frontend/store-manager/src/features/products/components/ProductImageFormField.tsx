import { Controller } from 'react-hook-form'
import { Button, classNames, toast } from '@setia/ui'
import { useCallback, useEffect, useRef } from 'react'
import useProductForm from '../hooks/useProductForm'
import { X } from 'lucide-react'
import { withTimestamp } from '@/utils/function'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
}

export default function ProductImageFormField({ form }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  // helper: show error toast exactly once per message
  const lastToastRef = useRef<string | null>(null)
  const showErrorToast = useCallback((msg: string) => {
    if (!msg) return
    if (lastToastRef.current === msg) return
    lastToastRef.current = msg
    toast({
      title: 'Error uploading image',
      description: msg,
    })
  }, [])

  // watch for Zod/RHF errors on imageURL and toast them
  const imageErrorMsg = form.formState.errors.imageURL?.message as
    | string
    | undefined
  useEffect(() => {
    if (imageErrorMsg) showErrorToast(imageErrorMsg)
    else lastToastRef.current = null
  }, [imageErrorMsg, showErrorToast])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      form.setValue('imageURL', file, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      })
    }
  }

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-3">
      <div className="self-stretch flex flex-col justify-start items-start gap-1">
        <div className=" h-6 justify-start text-gray-500 text-base font-semibold  leading-relaxed">
          Cover Image
        </div>
        <div className="self-stretch justify-start text-gray-500 text-base font-normal  leading-relaxed">
          Supports PNG, JPG, JPEG formats max 5MB.
        </div>
      </div>
      <Controller
        name="imageURL"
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
                      form.clearErrors('imageURL')
                      lastToastRef.current = null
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
                if (!file) return
                form.setValue('imageURL', file, {
                  shouldValidate: true,
                  shouldDirty: true,
                  shouldTouch: true,
                })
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

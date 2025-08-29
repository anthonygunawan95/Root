import { Controller } from 'react-hook-form'
import { Button, classNames, toast } from '@setia/ui'
import { useCallback, useEffect, useRef, useState } from 'react'
import useProductForm from '../hooks/useProductForm'
import { Plus, X } from 'lucide-react'
import { withTimestamp } from '@/utils/function'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
}

const MAX_IMAGES = 5
const MAX_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED = ['image/png', 'image/jpeg'] as const

export default function ProductImageFormField({ form }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null)

  // one-toast-per-message helper
  const lastToastRef = useRef<string | null>(null)
  const showErrorToast = useCallback((msg: string) => {
    if (!msg) return
    if (lastToastRef.current === msg) return
    lastToastRef.current = msg
    toast({
      title: 'Image upload error',
      description: msg,
    })
  }, [])

  // watch for Zod/RHF errors on images and toast them
  const imagesErrorMsg = form.formState.errors.imageURLs?.message as
    | string
    | undefined
  useEffect(() => {
    if (imagesErrorMsg) showErrorToast(imagesErrorMsg)
    else lastToastRef.current = null
  }, [imagesErrorMsg, showErrorToast])

  const getImages = () =>
    (form.getValues('imageURLs') as (File | string)[] | undefined) ?? []
  const setImages = (next: (File | string)[]) => {
    form.setValue('imageURLs', next, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }
  const imageSrc = (img: File | string) =>
    img instanceof File ? URL.createObjectURL(img) : withTimestamp(img)

  const handleFiles = (files: FileList | File[]) => {
    const current = getImages()
    const arr = Array.from(files)
    const remaining = Math.max(0, MAX_IMAGES - current.length)
    if (arr.length > remaining) {
      showErrorToast(
        `You can only add ${MAX_IMAGES} images in total. Extra files were ignored.`
      )
    }

    const next: (File | string)[] = []
    for (const file of arr.slice(0, remaining)) {
      if (!ACCEPTED.includes(file.type as any)) {
        showErrorToast('Only PNG and JPEG images are supported.')
        continue
      }
      if (file.size > MAX_SIZE) {
        showErrorToast('Each image must be at most 5MB.')
        continue
      }
      next.push(file)
    }
    if (next.length) setImages([...current, ...next])
  }

  // DnD helpers
  const onDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData('text/plain', String(index))
    e.dataTransfer.effectAllowed = 'move'
    setDraggingIndex(index)
  }

  const onDragEnd = () => setDraggingIndex(null)
  const moveImage = (from: number, to: number) => {
    const imgs = [...getImages()]
    if (from === to) return
    const [moved] = imgs.splice(from, 1)
    imgs.splice(Math.min(to, imgs.length), 0, moved)
    setImages(imgs)
  }

  // Drop on primary area: reorder to index 0 OR add files
  const onPrimaryDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const data = e.dataTransfer.getData('text/plain')
    if (data) {
      const from = parseInt(data, 10)
      if (Number.isFinite(from)) moveImage(from, 0)
      return
    }
    const files = e.dataTransfer.files
    if (files?.length) handleFiles(files)
  }

  // Drop on existing thumbnail index
  const onThumbDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    const from = parseInt(e.dataTransfer.getData('text/plain'), 10)
    if (Number.isFinite(from)) moveImage(from, dropIndex)
  }

  // Drop on empty slot (add tile). Supports reorder OR new files.
  const onAddSlotDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    const data = e.dataTransfer.getData('text/plain')
    if (data) {
      const from = parseInt(data, 10)
      if (Number.isFinite(from)) {
        moveImage(from, dropIndex)
        return
      }
    }
    const files = e.dataTransfer.files
    if (files?.length) handleFiles(files)
  }

  const handleClickAdd = () => fileInputRef.current?.click()

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-2">
      {/* Label (Figma style) */}
      <div className="self-stretch">
        <div className="text-gray-500 text-base font-semibold leading-relaxed">
          Cover Image{' '}
          <span className="text-gray-500 text-base font-normal leading-relaxed">
            (PNG, JPG, JPEG max 5MB)
          </span>
        </div>
      </div>

      <Controller
        name="imageURLs"
        control={form.control}
        defaultValue={[]}
        render={({ field: { value }, fieldState: { error } }) => {
          const images = (value as (File | string)[] | undefined) ?? []
          const primary = images[0]
          const thumbs = images.slice(1, MAX_IMAGES) // up to 4
          const remainingSlots = Math.max(0, MAX_IMAGES - images.length) // how many empty tiles to show
          // Absolute target index for the first empty slot:
          // primary is 0, thumbs are 1..images.length-1, so next empty slot is images.length
          const firstEmptyIndex = images.length

          return (
            <>
              {/* Primary */}
              <div
                className={classNames(
                  'relative w-full rounded-2xl overflow-hidden cursor-pointer group transition-all duration-150',
                  primary ? 'hover:opacity-90' : ''
                )}
                onClick={handleClickAdd}
                onDragOver={(e) => {
                  e.preventDefault()
                  e.dataTransfer.dropEffect = 'move'
                }}
                onDrop={onPrimaryDrop}
              >
                {primary ? (
                  <>
                    <img
                      src={imageSrc(primary)}
                      alt="Primary"
                      draggable
                      onDragStart={(e) => onDragStart(e, 0)}
                      onDragEnd={onDragEnd}
                      className={classNames(
                        'object-cover w-full aspect-square rounded-2xl select-none cursor-grab',
                        draggingIndex === 0 && 'cursor-grabbing'
                      )}
                      title="Drag to reorder"
                      aria-grabbed={draggingIndex === 0}
                    />
                    {/* Remove primary */}
                    <Button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        const imgs = [...images]
                        imgs.splice(0, 1)
                        setImages(imgs)
                        form.clearErrors('imageURLs')
                        lastToastRef.current = null
                      }}
                      className="absolute top-3 right-3 bg-stone-50 p-2.5 rounded-xl shadow hover:opacity-80 transition-all"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </Button>
                  </>
                ) : (
                  // Empty primary (still clickable/droppable)
                  <div className="h-full w-full rounded-xl border-2 border-dashed border-primary flex items-center justify-center hover:opacity-70 transition-all duration-150">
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

              {/* Thumbnails row (always 4 slots) */}
              <div className="self-stretch mt-2 grid grid-cols-4 gap-3">
                {/* Filled thumbs */}
                {thumbs.map((img, i) => {
                  const realIndex = i + 1 // actual index in images[]
                  return (
                    <div
                      key={`thumb-${realIndex}`}
                      className={classNames(
                        'relative w-full rounded-xl border border-gray-300 overflow-hidden bg-white cursor-grab aspect-square',
                        draggingIndex === realIndex && 'cursor-grabbing'
                      )}
                      draggable
                      onDragStart={(e) => onDragStart(e, realIndex)}
                      onDragEnd={onDragEnd}
                      onDragOver={(e) => {
                        e.preventDefault()
                        e.dataTransfer.dropEffect = 'move'
                      }}
                      onDrop={(e) => onThumbDrop(e, realIndex)}
                      title="Drag to reorder"
                      aria-grabbed={draggingIndex === realIndex}
                    >
                      <img
                        src={imageSrc(img)}
                        alt={`Image ${realIndex + 1}`}
                        className="h-full w-full object-cover select-none"
                      />
                      <Button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          const imgs = [...images]
                          imgs.splice(realIndex, 1)
                          setImages(imgs)
                          form.clearErrors('imageURLs')
                          lastToastRef.current = null
                        }}
                        className="absolute top-[2px] right-[2px] bg-stone-50 p-[3px] h-auto rounded-lg shadow hover:opacity-80 transition-all"
                        aria-label="Remove image"
                        title="Remove image"
                      >
                        <X className="w-3 h-3 text-gray-500" />
                      </Button>
                    </div>
                  )
                })}

                {/* Empty slots to fill up to 4 thumbs */}
                {Array.from({ length: Math.max(0, 4 - thumbs.length) }).map(
                  (_, i) => {
                    const dropIndex = firstEmptyIndex + i // target index if reordering here
                    return (
                      <button
                        type="button"
                        key={`add-${dropIndex}`}
                        onClick={handleClickAdd}
                        onDragOver={(e) => {
                          e.preventDefault()
                          e.dataTransfer.dropEffect = 'move'
                        }}
                        onDrop={(e) => onAddSlotDrop(e, dropIndex)}
                        className="w-full rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-50 relative cursor-pointer aspect-square"
                        aria-label="Add image"
                        title="Add image"
                      >
                        <Plus className="w-6 h-6 text-primary" />
                      </button>
                    )
                  }
                )}
              </div>

              {/* Hidden input (multiple) */}
              <input
                type="file"
                accept="image/png, image/jpeg"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={(e) => {
                  const files = e.target.files
                  if (!files?.length) return
                  handleFiles(files)
                  e.currentTarget.value = '' // allow re-selecting same file later
                }}
              />

              {/* Field-level error */}
              {error && (
                <p className="text-sm text-red-500 font-medium mt-2">
                  {error.message}
                </p>
              )}
            </>
          )
        }}
      />
    </div>
  )
}

'use client'

import { useRef } from 'react'
import { useController } from 'react-hook-form'
import useProductForm from '../hooks/useProductForm'
import { getFilenameFromURL } from '../functions'
import { FormMessage } from '@setia/ui'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
}

export default function ExclusiveContentForm({ form }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name: 'file',
    control: form.control,
  })

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    onChange(file)
  }

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <div className="text-gray-500 text-base font-semibold">Upload File</div>
        <div className="text-gray-500 text-base font-normal">
          Supports PDF, PNG, JPG, JPEG formats max 20MB.
        </div>
      </div>

      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <div className="flex w-full">
        <div className="flex-1 h-12 px-4 bg-white rounded-l-xl border border-gray-300 flex items-center overflow-hidden">
          <div
            className={`${
              value ? 'text-zinc-800' : 'text-slate-400'
            } text-base truncate`}
          >
            {typeof value === 'string' && getFilenameFromURL(value)}
            {value instanceof File && value.name}
            {!value && 'No file selected'}
          </div>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className="h-12 px-7 bg-green-100 rounded-r-xl border border-l-0 border-gray-300 text-primary font-semibold"
        >
          Choose File
        </button>
      </div>

      {error && (
        <FormMessage className="text-sm font-medium">
          {error.message}
        </FormMessage>
      )}
    </div>
  )
}

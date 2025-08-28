'use client'

import { useRef, useState } from 'react'
import { useController } from 'react-hook-form'
import useProductForm from '../hooks/useProductForm'
import { FormMessage } from '@setia/ui'

type Props = {
  form: ReturnType<typeof useProductForm>['form']
}

export default function ExclusiveContentForm({ form }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Single field: File | string (URL) | undefined
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name: 'file',
    control: form.control,
  })

  // Initial tab derives from current value
  const initialTab: 'file' | 'link' =
    typeof value === 'string' ? 'link' : 'file'
  const [tab, setTab] = useState<'file' | 'link'>(initialTab)

  // Keep the link text even if we clear the form field when switching to file
  const [linkDraft, setLinkDraft] = useState<string>(
    typeof value === 'string' ? value : ''
  )

  const switchTab = (next: 'file' | 'link') => {
    setTab(next)

    if (next === 'file') {
      // Only clear when switching TO file
      onChange(undefined)
      if (fileInputRef.current) fileInputRef.current.value = ''
    } else {
      // Restore the drafted/previous link into the single `file` field
      onChange(linkDraft)
    }
  }

  const handleClick = () => fileInputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onChange(file)
  }

  const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value
    setLinkDraft(v)
    onChange(v) // keep using the same `file` field
  }

  return (
    <div className="w-full max-w-md p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 flex flex-col gap-6 overflow-hidden">
      <div className="flex flex-col gap-3">
        <div className="text-zinc-800 text-xl font-bold">Digital Product</div>

        {/* Tabs */}
        <div className="p-1.5 bg-gray-200 rounded-lg inline-flex gap-2">
          <button
            type="button"
            onClick={() => switchTab('file')}
            className={`flex-1 px-4 py-1.5 rounded-lg text-sm font-semibold ${
              tab === 'file'
                ? 'bg-white text-zinc-800'
                : 'bg-transparent text-gray-500'
            }`}
          >
            Upload File
          </button>
          <button
            type="button"
            onClick={() => switchTab('link')}
            className={`flex-1 px-4 py-1.5 rounded-lg text-sm font-semibold ${
              tab === 'link'
                ? 'bg-white text-zinc-800'
                : 'bg-transparent text-gray-500'
            }`}
          >
            Upload via Link
          </button>
        </div>

        {/* Content */}
        {tab === 'file' ? (
          <div className="flex flex-col gap-2">
            <div className="text-gray-500 text-base">
              <span className="font-semibold">Product </span>
              <span className="font-normal">
                (PDF, PNG, JPG, JPEG max 20MB)
              </span>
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
                  className={`text-base truncate ${
                    value instanceof File ? 'text-zinc-800' : 'text-slate-400'
                  }`}
                >
                  {value instanceof File ? value.name : 'No file selected'}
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
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="text-gray-500 text-base font-semibold">
              Product Link
            </div>
            <input
              type="url"
              placeholder="https://brandsite.com/myproject"
              value={linkDraft}
              onChange={handleLinkChange}
              className="h-12 px-4 w-full bg-white rounded-xl border border-gray-300 outline-none"
            />
          </div>
        )}
      </div>

      {error && (
        <FormMessage className="text-sm font-medium">
          {error.message}
        </FormMessage>
      )}
    </div>
  )
}

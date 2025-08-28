import { MAX_FILE_SIZE } from '@/lib/tiptap-utils'
import { useAuthState } from '@/state'
import { useState } from 'react'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
export const useUploadImage = () => {
  const [loading, setLoading] = useState(false)
  const { accessToken, userID } = useAuthState()

  const uploadProfilePicture = async (file: File) => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('file', file)
      formData.append('userID', userID || '')

      const response = await fetch(`${BACKEND_URL}/api/avatar/upload`, {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        // The auth header will be added by your API client automatically
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Upload failed:', errorData.error)
        // Optionally show error to user
        return
      }

      const data = await response.json()
      console.log('Upload successful:', data.fileUrl)
      // Optionally update UI with new file URL
      setLoading(false)
      return data.fileUrl
    } catch (error) {
      console.error('Upload error:', error)
      // Optionally show error to user
      setLoading(false)
      return null
    }
  }

  // accepts a mix of Files (to upload) and existing URLs (string)
  // returns the final array of URLs (existing + newly uploaded) in the stored order
  const uploadImages = async (items: (File | string)[], productID: string) => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('productID', productID)
      formData.append('userID', userID || '')

      const manifest: Array<
        { kind: 'url'; value: string } | { kind: 'file'; key: string }
      > = []

      let fileIdx = 0
      for (const it of items) {
        if (it instanceof File) {
          const key = `file-${fileIdx++}`
          manifest.push({ kind: 'file', key })
          formData.append(key, it) // attach the blob under its key
        } else {
          manifest.push({ kind: 'url', value: it })
        }
      }

      formData.append('manifest', JSON.stringify({ items: manifest }))

      const res = await fetch(`${BACKEND_URL}/api/images/upload`, {
        method: 'POST',
        body: formData,
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      if (!res.ok) return

      const data: { fileUrls: string[] } = await res.json()
      return data.fileUrls
    } finally {
      setLoading(false)
    }
  }

  const uploadPayPerViewContentFile = async ({
    file,
    productID,
    stock = null,
  }: {
    file: File | string
    productID: string
    stock: number | null
  }) => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('productID', productID)
      if (stock) formData.append('stock', stock.toString())
      formData.append('userID', userID || '')

      const response = await fetch(`${BACKEND_URL}/api/content/upload`, {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        // The auth header will be added by your API client automatically
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Upload failed:', errorData.error)
        // Optionally show error to user
        return
      }

      const data = await response.json()
      console.log('Upload successful:', data.fileUrl)
      // Optionally update UI with new file URL
      setLoading(false)
    } catch (error) {
      console.error('Upload error:', error)
      // Optionally show error to user
      setLoading(false)
    }
  }

  type ProgressEvt = { progress: number }
  const uploadRTEImage = (
    file: File,
    opts: { onProgress?: (e: ProgressEvt) => void; signal?: AbortSignal } = {}
  ): Promise<string> => {
    const { onProgress, signal } = opts

    return new Promise((resolve, reject) => {
      try {
        if (!file) return reject(new Error('No file provided'))
        if (!file.type.startsWith('image/'))
          return reject(new Error('Only image files are allowed'))
        if (file.size > MAX_FILE_SIZE) {
          return reject(
            new Error(
              `File size exceeds maximum allowed (${Math.round(
                MAX_FILE_SIZE / (1024 * 1024)
              )}MB)`
            )
          )
        }

        setLoading(true)

        const form = new FormData()
        form.append('file', file)
        form.append('userID', userID || '')

        const xhr = new XMLHttpRequest()
        xhr.open('POST', `${BACKEND_URL}/api/rte/upload`)
        xhr.setRequestHeader('Authorization', `Bearer ${accessToken}`)

        xhr.upload.onprogress = (ev) => {
          if (!ev.lengthComputable) return
          const pct = Math.round((ev.loaded / ev.total) * 100)
          onProgress?.({ progress: pct })
        }

        xhr.onerror = () => {
          setLoading(false)
          reject(new Error('Network error during upload'))
        }

        xhr.onreadystatechange = () => {
          if (xhr.readyState !== 4) return
          setLoading(false)

          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const data = JSON.parse(xhr.responseText || '{}') as {
                fileUrl?: string
                error?: string
              }
              if (!data.fileUrl) {
                return reject(
                  new Error('Invalid server response (missing fileUrl)')
                )
              }
              onProgress?.({ progress: 100 })
              resolve(data.fileUrl)
            } catch {
              reject(new Error('Invalid JSON response from server'))
            }
          } else {
            try {
              const data = JSON.parse(xhr.responseText || '{}') as {
                error?: string
              }
              reject(new Error(data.error || `Upload failed (${xhr.status})`))
            } catch {
              reject(new Error(`Upload failed (${xhr.status})`))
            }
          }
        }

        if (signal) {
          if (signal.aborted) {
            xhr.abort()
            setLoading(false)
            return reject(new Error('Upload cancelled'))
          }
          const onAbort = () => {
            xhr.abort()
            setLoading(false)
            reject(new Error('Upload cancelled'))
          }
          signal.addEventListener('abort', onAbort, { once: true })
        }

        xhr.send(form)
      } catch (err) {
        setLoading(false)
        reject(err instanceof Error ? err : new Error('Upload failed'))
      }
    })
  }

  return {
    loading,
    uploadProfilePicture,
    uploadImages,
    uploadRTEImage,
    uploadPayPerViewContentFile,
  }
}

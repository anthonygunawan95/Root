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

  return {
    loading,
    uploadProfilePicture,
    uploadImages,
    uploadPayPerViewContentFile,
  }
}

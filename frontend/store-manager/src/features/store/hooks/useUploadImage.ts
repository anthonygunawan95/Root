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

  const uploadImage = async (file: File, productID: string) => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('productID', productID)
      formData.append('userID', userID || '')

      const response = await fetch(`${BACKEND_URL}/api/images/upload`, {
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
    }
  }

  const uploadPayPerViewContentFile = async ({
    file,
    productID,
  }: {
    file: File
    productID: string
  }) => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('productID', productID)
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
    uploadImage,
    uploadPayPerViewContentFile,
  }
}

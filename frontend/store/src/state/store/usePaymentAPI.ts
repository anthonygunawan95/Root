import { useState } from 'react'
import { useToast } from '@setia/ui'
import { apiClient, CreatePaymentRequest } from '@/utils/apiClient'
import { storeUserEmail, storeUserName } from '@/utils/userEmail'

export interface PaymentParams {
  productID: string
  email: string
  name?: string
  userPhone?: string
  userAddress?: string
  metadata?: any
}

export const usePaymentAPI = () => {
  const [loading, setLoading] = useState(false)
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null)
  const { toast } = useToast()

  const createPayment = async (
    params: PaymentParams
  ): Promise<{ success: boolean; paymentUrl?: string }> => {
    setLoading(true)
    setPaymentUrl(null)

    try {
      const request: CreatePaymentRequest = {
        product_id: params.productID,
        user_email: params.email,
        user_name: params.name || params.email,
        metadata: params.metadata,
      }

      const response = await apiClient.createPayment(request)

      if (response.success && response.payment_url) {
        setPaymentUrl(response.payment_url)

        // Store user email and name for future use
        storeUserEmail(params.email)
        if (params.name && params.name.trim() !== '') {
          storeUserName(params.name)
        }

        toast({
          title: 'Payment Created',
          description: 'Redirecting to payment gateway...',
        })

        return { success: true, paymentUrl: response.payment_url }
      } else {
        throw new Error(response.message || 'Payment creation failed')
      }
    } catch (error: any) {
      console.error('Payment creation error:', error)

      toast({
        title: 'Payment Error',
        description:
          error.message || 'Failed to create payment. Please try again.',
      })

      return { success: false }
    } finally {
      setLoading(false)
    }
  }

  const clearPaymentUrl = () => {
    setPaymentUrl(null)
  }

  return {
    createPayment,
    loading,
    paymentUrl,
    clearPaymentUrl,
  }
}

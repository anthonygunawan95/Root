// API client for REST endpoints
const API_BASE_URL = `${
  import.meta.env.VITE_BACKEND_URL || 'http://localhost:9999'
}`

export interface CreatePaymentRequest {
  product_id: string
  user_email: string
  user_name?: string
  metadata?: any
}

export interface CreatePaymentResponse {
  success: boolean
  payment_id: string
  payment_url: string
  message: string
}

export interface ApiError {
  error: string
  message?: string
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  async createPayment(
    request: CreatePaymentRequest
  ): Promise<CreatePaymentResponse> {
    const response = await fetch(`${this.baseUrl}/api/payment/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({
        error: 'Unknown error occurred',
      }))
      throw new Error(
        errorData.message || errorData.error || 'Payment creation failed'
      )
    }

    return response.json()
  }
}

export const apiClient = new ApiClient()

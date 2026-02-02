export interface ProviderDataGraphQLError {
  message: string
  locations?: Array<{ line: number; column: number }>
  path?: Array<string | number>
  extensions?: Record<string, any>
}

export interface ProviderDataGraphQLResponse<T> {
  data?: T
  errors?: ProviderDataGraphQLError[]
}

export interface ProviderDataGraphQLRequestOptions<TVariables = Record<string, any>> {
  query: string
  variables?: TVariables
  headers?: HeadersInit
  signal?: AbortSignal
}

export interface ProviderDataRefreshResponse {
  status: string
  message: string
}

export type ProviderDataPlatform = 'youtube' | 'instagram' | 'tiktok' | 'all'

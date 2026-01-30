import { PROVIDER_DATA_BASE_URL } from './constants'
import { ProviderDataGraphQLError, ProviderDataGraphQLRequestOptions, ProviderDataGraphQLResponse, ProviderDataPlatform, ProviderDataRefreshResponse } from './types'

export class GraphQLFetchError extends Error {
  constructor(
    public errors: ProviderDataGraphQLError[],
    public response?: Response
  ) {
    super(errors.map(e => e.message).join(', '))
    this.name = 'ProviderDataGraphQLFetchError'
  }
}

async function fetchGraphQL<TData, TVariables = Record<string, any>>(
  endpoint: string,
  options: ProviderDataGraphQLRequestOptions<TVariables>
): Promise<TData> {
  const { query, variables, headers, signal } = options

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: JSON.stringify({
      query,
      ...(variables && { variables }),
    }),
    signal,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  const json = await response.json() as ProviderDataGraphQLResponse<TData>

  if (json.errors && json.errors.length > 0) {
    throw new GraphQLFetchError(json.errors, response)
  }

  if (!json.data) {
    throw new Error('No data returned from GraphQL endpoint')
  }

  return json.data
}

export const refreshProviderData = async (userId: string, platform: ProviderDataPlatform) => {
  const searchParams = new URLSearchParams({
    platform: platform,
    user_id: userId,
  })

  const res = await fetch(
    `${PROVIDER_DATA_BASE_URL}/data-api?${searchParams.toString()}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    }
  )

  if (!res.ok) {
    throw new Error(`refreshProviderData failed: ${res.status}`)
  }

  const json = await res.json()

  return json as ProviderDataRefreshResponse
}

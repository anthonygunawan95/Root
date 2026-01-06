import { META_ADDITIONAL_SCOPES, META_APP_ID, META_APP_SECRET, META_GRAPH_BASE_URL, META_GRAPH_VERSION } from './constants'
import { MetaAuthorizedIDs, MetaDebugTokenData, MetaGranularScope } from './types'

type AuthorizedIds = {
  page_user_ids: MetaAuthorizedIDs['page_user_ids']
  ig_user_ids: MetaAuthorizedIDs['ig_user_ids']
}

export const reauthorizeMetaAccount = () => {
  const search = new URLSearchParams({
      client_id: META_APP_ID,
      redirect_uri: `https://dashboard.rootnow.online/oauth/meta/callback`,
      response_type: "token",
      scope: META_ADDITIONAL_SCOPES.join(","),
    })

    window.location.href = `https://www.facebook.com/${META_GRAPH_VERSION}/dialog/oauth?${search.toString()}`
}

export const fetchMetaDebugToken = async (inputToken: string): Promise<MetaDebugTokenData | undefined> => {
  try {
    const appToken = `${META_APP_ID}|${META_APP_SECRET}`

    const searchParams = new URLSearchParams({
      input_token: inputToken,
      access_token: appToken
    })

    const res = await fetch(`${META_GRAPH_BASE_URL}/debug_token?${searchParams.toString()}`)

    if (!res.ok) {
      throw new Error(`Meta API error: ${res.text()}`)
    }

    const json = await res.json()

    const granularScopes = json.data.granular_scopes as MetaGranularScope[]
    const authorizedIds = granularScopes.reduce<AuthorizedIds>((acc, item) => {
      const targetIds = item.target_ids

      if (!targetIds) return acc
      if (!targetIds.length) return acc

      switch (item.scope) {
        case "instagram_basic":
          acc.ig_user_ids.push(...targetIds)
          break

        case "pages_show_list":
          acc.page_user_ids.push(...targetIds)
          break
      }

      return acc
    
  }, { page_user_ids: [], ig_user_ids: [] })

    return {
      ...json.data,
      authorized_ids: {
        ...authorizedIds,
        active_ig_user_id: authorizedIds.ig_user_ids?.[0]
      }
    }
  } catch (error) {
    console.error(error)
  }
}

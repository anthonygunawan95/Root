import { META_GRAPH_BASE_URL } from './constants'
import { MetaIGProfile } from './types'


export const fetchMetaIGProfile = async (
  igUserId: string,
  accessToken: string
): Promise<MetaIGProfile | undefined> => {
  try {
    const params = new URLSearchParams({
      fields: [
        'name',
        'username',
        'follows_count',
        'followers_count',
        'website',
        'profile_picture_url',
      ].join(','),
      access_token: accessToken,
    })

    const res = await fetch(
      `${META_GRAPH_BASE_URL}/${igUserId}?${params.toString()}`
    )

    if (!res.ok) {
      throw new Error(`fetchIGProfile failed: ${res.status}`)
    }

    const json = await res.json()

    return {
      ...json,
      ig_url: `https://instagram.com/${json.username}`
    }
  } catch (error) {
    console.error('[fetchMetaIGProfile]', error)
    throw error
  }
}

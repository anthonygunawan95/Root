import { YT_CHANNEL_ENDPOINT } from '../constants'

export interface YouTubeChannelInfo {
  id: string
  name: string
  avatar: string
  username: string | null
  url: string
  joinedYear: number
  totalVideos: number
  subscribersCount: number
  viewCount: number
}

export async function fetchMyChannelInfo(
  accessToken: string
): Promise<YouTubeChannelInfo | undefined> {
  try {
    const res = await fetch(
      `${YT_CHANNEL_ENDPOINT}?part=snippet,statistics&mine=true`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    )
  
    if (!res.ok) {
      throw new Error(`YouTube API error: ${res.status}`)
    }
  
    const data = await res.json()
    const channel = data.items?.[0]
  
    if (!channel) {
      throw new Error('No channel found for the authenticated user')
    }
  
    const customUrl: string | undefined = channel.snippet.customUrl
  
    return {
      id: channel.id,
      name: channel.snippet.title,
      avatar: channel.snippet.thumbnails.high.url,
      username: customUrl ?? null,
      url: customUrl
        ? `https://www.youtube.com/${customUrl}`
        : `https://www.youtube.com/channel/${channel.id}`,
      joinedYear: new Date(channel.snippet.publishedAt).getFullYear(),
      totalVideos: Number(channel.statistics.videoCount),
      subscribersCount: Number(channel.statistics.subscriberCount),
      viewCount: Number(channel.statistics.viewCount),
    }
  } catch (error) {
    console.error(error)
  }
}

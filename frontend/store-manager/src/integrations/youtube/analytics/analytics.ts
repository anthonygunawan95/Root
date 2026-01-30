import { YT_REPORTS_ENDPOINT } from '../constants'
import { YouTubeAnalyticsParams, YouTubeAnalyticsResponse } from './types'

/**
 * 
 * @param accessToken Google access token from clerk or oauth2
 * @param startDate format YYYY-MM-DD
 * @param endDate format YYYY-MM-DD
 * @param query 
 * @returns 
 * 
 * Example response
 * {
    "kind": "youtubeAnalytics#resultTable",
    "columnHeaders": [
      {
        "name": string,
        "dataType": string,
        "columnType": string
      },
      ... more headers ...
    ],
    "rows": [
      [
        {value}, {value}, ...
      ]
    ]
  }
 */

export async function fetchYouTubeAnalytics({
  accessToken,
  startDate,
  endDate,
  query
}: YouTubeAnalyticsParams): Promise<YouTubeAnalyticsResponse | undefined> {
  try {
    const params = new URLSearchParams({
      ids: "channel==MINE",
      startDate,
      endDate,
      metrics: query.metrics,
    })

    if (query.dimensions) {
      params.set("dimensions", query.dimensions)
    }

    if (query.filters) {
      params.set("filters", query.filters)
    }

    if (query.maxResults) {
      params.set('maxResults', `${query.maxResults}`)
    }

    if (query.sort) {
      params.set('sort', query.sort)
    }

    if (query.startIndex) {
      params.set('startIndex', `${query.startIndex}`)
    }

    const res = await fetch(
      `${YT_REPORTS_ENDPOINT}?${params.toString()}`,
      { headers: { Authorization: `Bearer ${accessToken}` },
    })

    if (!res.ok) {
      const err = await res.text()
      throw new Error(`YouTube Analytics API error: ${err}`)
    }

    return res.json()
  } catch (error) {
    console.error(error)
  }
}

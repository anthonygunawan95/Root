export interface YouTubeAnalyticsQuery {
  metrics: string
  dimensions?: string
  filters?: string
  maxResults?: number
  sort?: string
  startIndex?: number
}

export interface YouTubeAnalyticsParams {
  accessToken: string
  startDate: string
  endDate: string
  query: YouTubeAnalyticsQuery
}

export interface YouTubeAnalyticsResponse {
  columnHeaders: Array<{
    name: string
    columnType: "DIMENSION" | "METRIC"
    dataType: string
  }>
  rows?: Array<Array<string | number>>
}


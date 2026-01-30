export interface UseYouTubeAnalyticsParams {
  startDate: string
  endDate: string
  maxResults?: number
  startIndex?: number
}

export interface ViewsByCountryResult {
  country: string
  views: number
  share: number
}

export interface ViewsByVideoResult {
  video: string
  views: number
}

export interface ViewPercentageByAudienceResult {
  ageGroup: string
  gender: string
  viewerPercentage: number
}
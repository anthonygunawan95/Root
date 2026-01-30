export interface MetaDebugTokenResponse {
  data: MetaDebugTokenData
}

export interface MetaDebugTokenData {
  app_id: string
  type: 'USER' | 'PAGE' | 'APP'
  application: string
  data_access_expires_at: number
  expires_at: number
  is_valid: boolean
  issued_at: number
  scopes: string[]
  user_id: string
  granular_scopes: MetaGranularScope[]
  authorized_ids?: MetaAuthorizedIDs
}

export interface MetaAuthorizedIDs {
  ig_user_ids: string[]
  page_user_ids: string[]
  active_ig_user_id?: string
}

export interface MetaGranularScope {
  scope: string
  target_ids?: string[]
}

export interface MetaInsightValue {
  value: Record<string, number>
}

export interface MetaInsightData {
  name: string
  period: string
  values: MetaInsightValue[]
}

export interface MetaInsightsResponse {
  data: MetaInsightData[]
}

export interface MetaIGProfile {
  name: string
  username: string
  follows_count: number
  followers_count: number
  website: string | null
  profile_picture_url: string
  ig_url?: string
}

export interface MetaDemographicValue {
  [key: string]: number
}

export interface MetaFollowerDemographicResponse {
  data: Array<{
    name: 'follower_demographics'
    period: 'lifetime'
    values: Array<{
      value: MetaDemographicValue
    }>
  }>
}

export interface MetaAudienceRow {
  dimension: 'Age' | 'Gender' | 'City'
  label: string
  followers: number
}

export type MetaDemographicMap = Record<string, number>

export interface MetaDemographicResultItem {
  dimension_values: string[]
  value: number
}

export interface MetaInsightsResult {
  segment: string
  followers: number
}

export interface MetaFollowerInsightsResult {
  age: MetaInsightsResult[]
  gender: MetaInsightsResult[]
  city: MetaInsightsResult[]
}
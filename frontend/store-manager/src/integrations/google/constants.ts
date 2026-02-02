export const GOOGLE_OAUTH2_BASE_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

export const GOOGLE_ADDITIONAL_SCOPES = [
  'https://www.googleapis.com/auth/youtube.readonly',
  'https://www.googleapis.com/auth/yt-analytics.readonly'
]

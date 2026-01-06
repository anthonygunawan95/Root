export const META_GRAPH_VERSION = 'v24.0'

export const META_APP_ID = import.meta.env.VITE_META_APP_ID
export const META_APP_SECRET = import.meta.env.VITE_META_APP_SECRET

export const META_GRAPH_BASE_URL= `https://graph.facebook.com/${META_GRAPH_VERSION}`

export const META_ADDITIONAL_SCOPES = [
  'instagram_basic',
  'instagram_manage_insights',
  'pages_show_list',
  'pages_read_engagement',
]
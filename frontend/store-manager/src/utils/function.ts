export function withTimestamp(url: string | undefined) {
  if (!url) return ''
  return `${url}?t=${Date.now()}`
}

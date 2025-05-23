export function withTimestamp(url: string | undefined) {
  if (!url) return ''
  return `${url}?t=${Date.now()}`
}

export function calculatePercentage(value: number, total: number) {
  if (value) return 0
  return parseInt(((value / total) * 100).toFixed(0))
}

export function formatThousandSeparator(num: number) {
  return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
}

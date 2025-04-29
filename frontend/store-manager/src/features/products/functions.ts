import { parseRRule } from '@setia/ui'
import { PRODUCT_STATUS } from './constants'

export const generateRRule = (
  days: string[],
  duration: string,
  from: string,
  to: string
) => {
  // create rrule
  const daysString = days.join(',')

  // create byHour based on from and to
  const fromParts = from.split(':')
  const toParts = to.split(':')
  const byHourFrom = fromParts[0]
  const byHourTo = toParts[0]
  var byHour = ''
  for (let i = parseInt(byHourFrom); i < parseInt(byHourTo); i++) {
    byHour += `${i}`
    if (i < parseInt(byHourTo) - 1) {
      byHour += ','
    }
  }

  // create byMinute based on duration
  var numDuration = 30
  if (duration === '15m') {
    numDuration = 15
  } else if (duration === '30m') {
    numDuration = 30
  } else if (duration === '1h') {
    numDuration = 60
  }
  var byMinute
  if (numDuration === 15) {
    byMinute = '0,15,30,45'
  } else if (numDuration === 30) {
    byMinute = '0,30'
  } else if (numDuration === 60) {
    byMinute = '0'
  }
  const rrule = `FREQ=WEEKLY;BYDAY=${daysString};BYHOUR=${byHour};BYMINUTE=${byMinute};`
  return {
    rrule,
    numDuration,
  }
}

export const parseRRulePattern = (rrulePattern: string) => {
  const parsed = parseRRule(rrulePattern || '')
  const from = parsed.byHour ? parsed.byHour[0] : 8
  const to = parsed.byHour ? parsed.byHour[parsed.byHour.length - 1] + 1 : 17
  const duration =
    60 - (parsed.byMinute ? parsed.byMinute[parsed.byMinute.length - 1] : 0)

  return {
    days: parsed.byDay,
    duration: duration === 15 ? '15m' : duration === 30 ? '30m' : '1h',
    from: `${from}:00`,
    to: `${to}:00`,
  }
}

export const getFilenameFromURL = (url: string) => {
  const parts = url.split('/')
  const filename = parts[parts.length - 1]
  return filename
}

export const getActiveStatuses = () => {
  return Object.keys(PRODUCT_STATUS)
    .filter((status) => status !== 'deleted')
    .map((status) => ({
      label: PRODUCT_STATUS[status as keyof typeof PRODUCT_STATUS],
      value: status,
    }))
}

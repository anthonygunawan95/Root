import { COMPACT_TIMEZONES } from './constants'

export function getTimezonesList() {
  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone

  const TIMEZONE_OPTIONS = COMPACT_TIMEZONES.some((t) => t.value === userTz)
    ? COMPACT_TIMEZONES
    : [{ value: userTz, label: `(GMT auto) ${userTz}` }, ...COMPACT_TIMEZONES]
  return TIMEZONE_OPTIONS
}

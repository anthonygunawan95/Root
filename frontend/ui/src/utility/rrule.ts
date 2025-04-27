interface RRuleComponents {
  freq: string | null
  byDay: string[] | null
  byHour: number[] | null
  byMinute: number[] | null
}

export const parseRRule = (rrule: string): RRuleComponents => {
  // Initialize with null values
  const components: RRuleComponents = {
    freq: null,
    byDay: null,
    byHour: null,
    byMinute: null,
  }

  // Split the RRULE into components
  const parts = rrule.split(';')

  parts.forEach((part) => {
    if (part.startsWith('FREQ=')) {
      components.freq = part.replace('FREQ=', '')
    } else if (part.startsWith('BYDAY=')) {
      components.byDay = part.replace('BYDAY=', '').split(',')
    } else if (part.startsWith('BYHOUR=')) {
      components.byHour = part
        .replace('BYHOUR=', '')
        .split(',')
        .map((h) => parseInt(h, 10))
    } else if (part.startsWith('BYMINUTE=')) {
      components.byMinute = part
        .replace('BYMINUTE=', '')
        .split(',')
        .map((m) => parseInt(m, 10))
    }
  })

  return components
}

interface TimeSlotMap {
  [month: string]: {
    dates: number[]
    timeSlots: string[]
  }
}

/**
 * Convert RRULE day codes to JavaScript day numbers
 * @param dayCode RRULE day code (MO, TU, etc.)
 * @returns JavaScript day number (0-6, where 0 is Sunday)
 */
function dayCodeToNumber(dayCode: string): number {
  const dayMap: { [key: string]: number } = {
    SU: 0,
    MO: 1,
    TU: 2,
    WE: 3,
    TH: 4,
    FR: 5,
    SA: 6,
  }

  return dayMap[dayCode]
}

/**
 * Get all dates in a month that fall on specified days of the week
 * @param year The year
 * @param month The month (0-11)
 * @param weekdays Array of day numbers (0-6, where 0 is Sunday)
 * @returns Array of day numbers in the month that fall on the specified weekdays
 */
function getDatesForMonth(
  year: number,
  month: number,
  weekdays: number[]
): number[] {
  const dates: number[] = []
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day)
    const dayOfWeek = date.getDay()

    if (weekdays.includes(dayOfWeek)) {
      dates.push(day)
    }
  }

  return dates
}

/**
 * Create time slots from hours and minutes
 * @param hours Array of hours
 * @param minutes Array of minutes
 * @returns Formatted time slots (e.g., "18:00")
 */
function createTimeSlots(hours: number[], minutes: number[]): string[] {
  const timeSlots: string[] = []

  for (const hour of hours) {
    for (const minute of minutes) {
      const formattedHour = hour.toString().padStart(2, '0')
      const formattedMinute = minute.toString().padStart(2, '0')
      timeSlots.push(`${formattedHour}:${formattedMinute}`)
    }
  }

  return timeSlots
}

/**
 * Generate a month/date/timeslot map from a parsed RRULE object
 * @param parsedRRule The parsed RRULE object
 * @param year The year to generate dates for (defaults to current year)
 * @returns A map of months to dates and timeslots
 */
export function generateTimeSlotMap(
  parsedRRule: RRuleComponents,
  year: number = new Date().getFullYear()
): TimeSlotMap {
  // Create the result map
  const result: TimeSlotMap = {}

  // Convert day codes to day numbers
  const weekdays = parsedRRule.byDay?.map(dayCodeToNumber) ?? []

  // Create time slots
  const timeSlots = createTimeSlots(
    parsedRRule.byHour ?? [],
    parsedRRule.byMinute ?? []
  )

  // Generate data for each month
  for (let month = 0; month < 12; month++) {
    const monthName = new Date(year, month, 1).toLocaleString('default', {
      month: 'long',
    })
    const dates = getDatesForMonth(year, month, weekdays)

    result[monthName] = {
      dates,
      timeSlots,
    }
  }

  return result
}

export const convertMonthToNumber = (month: string): number => {
  const monthMap: { [key: string]: number } = {
    January: 0,
    February: 1,
    March: 2,
    April: 3,
    May: 4,
    June: 5,
    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
    December: 11,
  }

  return monthMap[month]
}

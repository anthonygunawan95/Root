import { z } from 'zod'

export const COMPACT_TIMEZONES = [
  { value: 'Etc/GMT+12', label: '(GMT−12:00) Baker Island' },
  { value: 'Pacific/Honolulu', label: '(GMT−10:00) Hawaii' },
  { value: 'America/Anchorage', label: '(GMT−09:00) Alaska' },
  {
    value: 'America/Los_Angeles',
    label: '(GMT−08:00) Pacific Time (US & Canada)',
  },
  { value: 'America/Denver', label: '(GMT−07:00) Mountain Time (US & Canada)' },
  { value: 'America/Chicago', label: '(GMT−06:00) Central Time (US & Canada)' },
  {
    value: 'America/New_York',
    label: '(GMT−05:00) Eastern Time (US & Canada)',
  },
  { value: 'America/Halifax', label: '(GMT−04:00) Atlantic Time (Canada)' },
  {
    value: 'America/Argentina/Buenos_Aires',
    label: '(GMT−03:00) Buenos Aires',
  },
  { value: 'Atlantic/South_Georgia', label: '(GMT−02:00) South Georgia' },
  { value: 'Atlantic/Azores', label: '(GMT−01:00) Azores' },
  { value: 'UTC', label: '(GMT±00:00) UTC' },
  { value: 'Europe/London', label: '(GMT+01:00) London' },
  { value: 'Europe/Berlin', label: '(GMT+02:00) Berlin' },
  { value: 'Europe/Moscow', label: '(GMT+03:00) Moscow' },
  { value: 'Asia/Dubai', label: '(GMT+04:00) Dubai' },
  { value: 'Asia/Karachi', label: '(GMT+05:00) Karachi' },
  { value: 'Asia/Dhaka', label: '(GMT+06:00) Dhaka' },
  { value: 'Asia/Jakarta', label: '(GMT+07:00) Jakarta' },
  { value: 'Asia/Singapore', label: '(GMT+08:00) Singapore' }, // ✅ includes GMT+8
  { value: 'Asia/Tokyo', label: '(GMT+09:00) Tokyo' },
  { value: 'Australia/Sydney', label: '(GMT+10:00) Sydney' },
  { value: 'Pacific/Noumea', label: '(GMT+11:00) New Caledonia' },
  { value: 'Pacific/Kiritimati', label: '(GMT+14:00) Line Islands' }, // max offset
]

export enum BookingStatus {
  confirmed = 'confirmed',
  pending = 'pending',
  canceled = 'canceled',
}

export const REJECT_REASONS = [
  "I'm not available at this time",
  'This session isn’t a good fit',
  'Personal emergency or conflict',
  'Prefer not to disclose',
].map((reason) => ({ label: reason, value: reason }))

export const rejectBookingFormSchema = z.object({
  bookingID: z.string(),
  reasonRejected: z.string().trim().min(1, 'Required'),
})

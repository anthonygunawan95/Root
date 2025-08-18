import { useAvailableTimeSlotsLazyQuery } from '@/queries/generated/graphql'
import { addMilliseconds, addMinutes } from 'date-fns'
import { formatInTimeZone, getTimezoneOffset } from 'date-fns-tz'
import { useStoreState } from './useStoreState'
import { useStore } from './useStore'

export const useAvailableTimeSlots = () => {
  const [_getAvailableTimeSlots, { data, loading, error }] =
    useAvailableTimeSlotsLazyQuery({
      fetchPolicy: 'network-only',
    })

  const { setSelectedTimeSlot, setTimeSlotOptions } = useStoreState()
  const { store } = useStore()
  const themeId = store?.themeID

  const getAvailableTimeSlots = async ({
    productID,
    date,
  }: {
    productID: string
    date: string
  }) => {
    const response = await _getAvailableTimeSlots({
      variables: {
        productId: productID,
        date: date,
      },
      fetchPolicy: 'network-only',
    })
    if (response) {
      return response.data?.availableTimeSlots || []
    }
    return []
  }

  const getSelectedDayAvailableTimeSlots = async (
    productID: string,
    date: string,
    creatorTz: string,
    duration?: number
  ) => {
    try {
      const timeSlots = await getAvailableTimeSlots({ productID, date })

      const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone
      const baseDate = new Date(date)

      const creatorOffset = getTimezoneOffset(creatorTz, baseDate)
      const userOffset = getTimezoneOffset(userTz, baseDate)
      const offsetDiff = userOffset - creatorOffset // in ms

      const options = timeSlots.map((slot) => {
        const [h, m] = slot.split(':').map(Number)

        const dateInCreatorTz = new Date(
          baseDate.getFullYear(),
          baseDate.getMonth(),
          baseDate.getDate(),
          h,
          m,
          0,
          0
        )

        const localStart = addMilliseconds(dateInCreatorTz, offsetDiff)

        if (themeId === 2 && duration) {
          const localEnd = addMinutes(localStart, duration)

          return {
            label: `${formatInTimeZone(
              localStart,
              userTz,
              'HH:mm'
            )} - ${formatInTimeZone(localEnd, userTz, 'HH:mm')}`,
            value: formatInTimeZone(localStart, userTz, 'HH:mm'),
          }
        }

        return {
          label: formatInTimeZone(localStart, userTz, 'HH:mm'),
          value: formatInTimeZone(localStart, userTz, 'HH:mm'),
        }
      })

      if (timeSlots.length === 0) {
        setSelectedTimeSlot('No time slots available')
        setTimeSlotOptions([
          {
            label: 'No time slots available',
            value: 'No time slots available',
          },
        ])
        return null
      }

      setSelectedTimeSlot(options[0].value)
      setTimeSlotOptions(options)
      return options[0]
    } catch (e) {
      console.error(e)
      return null
    }
  }

  return {
    availableTimeSlots: data,
    availableTimeSlotsLoading: loading,
    availableTimeSlotsError: error,
    getAvailableTimeSlots,
    getSelectedDayAvailableTimeSlots,
  }
}

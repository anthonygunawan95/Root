import { useBuyMeetingMutation } from '@/queries/generated/graphql'
import { storeUserEmail } from '@/utils/userEmail'
import { useToast } from '@setia/ui'
export const useBuyMeeting = () => {
  const [_buyMeeting, { data, loading, error }] = useBuyMeetingMutation()

  // toast
  const { toast } = useToast()

  const buyMeeting = async ({
    productID,
    date,
    email,
  }: {
    productID: string
    date: string
    email: string
  }) => {
    console.log('buyMeeting: ', productID, date)
    try {
      const resp = await _buyMeeting({
        variables: {
          productId: productID,
          date: date,
          email: email,
        },
      })
      const success = resp.data?.buyMeeting
      if (success) {
        toast({
          title: 'Success',
          description: 'You will get meeting invite shortly via email.',
        })

        // if success, store user email for future use
        storeUserEmail(email)

        return true
      }
    } catch (e: any) {
      console.log('error: ', e)
      if (e.message === 'calendar is not available') {
        alert(
          'This time slot is no longer available. Please choose another one.'
        )
      }
    }
    return false
  }

  return {
    buyMeeting: buyMeeting,
    buyMeetingData: data,
    buyMeetingLoading: loading,
    buyMeetingError: error,
  }
}

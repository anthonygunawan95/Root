import { SlotLabelContentArg } from '@fullcalendar/core'
import { format } from 'date-fns'

export default function SlotLabelContent(
  slotLabelContentArg: SlotLabelContentArg
) {
  const { date } = slotLabelContentArg
  return (
    <div className="w-[60px] text-gray-500 text-xs font-normal bg-stone-50 text-center border-0">
      {format(date, 'HH:mm')}
    </div>
  )
}

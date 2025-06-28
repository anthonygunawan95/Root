import { DayHeaderContentArg } from '@fullcalendar/core'
import { format } from 'date-fns'

export default function DayHeaderContent(
  dayHeaderContentArg: DayHeaderContentArg
) {
  const { view, date, isToday } = dayHeaderContentArg
  if (view.type === 'dayGridMonth') {
    return (
      <div className="self-stretch h-14 py-[3px] bg-white inline-flex justify-center items-center">
        <div className="flex-1 h-14 inline-flex flex-col justify-center items-center">
          <div className="justify-start text-zinc-800 text-lg font-semibold leading-loose">
            {format(date, 'eee')}
          </div>
        </div>
      </div>
    )
  }

  if (view.type === 'timeGridWeek') {
    return (
      <div
        className={`self-stretch h-14 py-[3px] inline-flex justify-center items-center w-full ${
          isToday && 'bg-green-700 rounded-xl'
        }`}
      >
        <div className="flex-1 h-14 inline-flex flex-col justify-center items-center">
          <div
            className={`justify-start  text-lg font-semibold leading-loose ${
              isToday ? 'text-white' : 'text-zinc-800'
            }`}
          >
            {format(date, 'd')}
          </div>
          <div
            className={`text-center justify-start text-xs font-normal leading-tight ${
              isToday ? 'text-white' : ' text-gray-500'
            }`}
          >
            {format(date, 'eee')}
          </div>
        </div>
      </div>
    )
  }
}

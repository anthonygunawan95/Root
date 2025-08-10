import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import DayHeaderContent from './DayHeaderContent'
import SlotLabelContent from './SlotLabelContent'
import EventContent from './EventContent'
import { CalendarBookingFragment } from '@/queries/generated/graphql'

type Props = {
  bookings: CalendarBookingFragment[]
}

export default function CalendarView({ bookings }: Props) {
  console.log('bookings', bookings)
  const events = bookings.map((booking) => {
    return {
      id: booking.ID,
      title: booking.userEmail,
      start: booking.start,
      end: booking.end,
      eventTitle: booking.product.name,
      allDay: false,
      status: booking.status,
    }
  })

  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      height="calc(100vh - 265px)"
      headerToolbar={{
        left: 'title,prev,next,today',
        center: '',
        right: 'dayGridMonth,timeGridWeek,timeGridDay',
      }}
      allDaySlot={true}
      dayHeaderContent={DayHeaderContent}
      slotLabelContent={SlotLabelContent}
      initialView="timeGridWeek"
      slotDuration={'00:15:00'}
      slotLabelInterval={{ hours: 1 }}
      slotLabelFormat={{
        hour: '2-digit',
        minute: '2-digit',
        omitZeroMinute: false,
        hour12: false,
      }}
      dayMaxEvents={false}
      weekends={true}
      // select={handleDateSelect}
      eventContent={EventContent}
      // eventClick={handleEventClick}
      events={events}
    />
  )
}

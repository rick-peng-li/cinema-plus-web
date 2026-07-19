import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

function ReservationsCalendar({ reservations, cinemas, movies }) {
  const onFindAttr = (id, list, attr) => {
    const item = list.find(item => item._id === id);
    return item ? item[attr] : `Not ${attr} Found`;
  };

  const events = reservations.map(reservation => ({
    title: `Movie: ${onFindAttr(
      reservation.movieId,
      movies,
      'title'
    )}-Cinema: ${onFindAttr(reservation.cinemaId, cinemas, 'name')}`,
    start: reservation.date,
    url: `/movie/${reservation.movieId}`
  }));

  return (
    <FullCalendar
      initialView="dayGridMonth"
      headerToolbar={{
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
      }}
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      events={events}
    />
  );
}

export default ReservationsCalendar;

import React from 'react';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Typography } from '@mui/material';
import styles from './styles';

const ViewReservation = ({ classes, className, reservation, movies = [], cinemas = [] }) => {
  const rootClassName = classNames(classes.root, className);
  
  if (!reservation) return null;

  const movie = movies.find(m => m._id === reservation.movieId);
  const cinema = cinemas.find(c => c._id === reservation.cinemaId);

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        Reservation Details
      </Typography>
      <div className={classes.fields}>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>User</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.username}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Phone</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.phone}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Movie</Typography>
          <Typography variant="body1" className={classes.value}>{movie ? movie.title : 'Movie not found'}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Cinema</Typography>
          <Typography variant="body1" className={classes.value}>{cinema ? cinema.name : 'Cinema not found'}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Start Time</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.startAt}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Date</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.date ? new Date(reservation.date).toLocaleDateString() : 'N/A'}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Ticket Price</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.ticketPrice} €</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Total</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.total} €</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Checkin Status</Typography>
          <Typography variant="body1" className={classes.value}>{reservation.checkin ? 'Checked In' : 'Not Checked In'}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Seats</Typography>
          <Typography variant="body1" className={classes.value}>
            {reservation.seats && reservation.seats.length > 0 
              ? reservation.seats.join(', ') 
              : 'N/A'}
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default withStyles(styles)(ViewReservation);
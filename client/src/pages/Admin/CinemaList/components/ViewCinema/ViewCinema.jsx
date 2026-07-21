import React from 'react';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Typography } from '@mui/material';
import styles from './styles';

const ViewCinema = ({ classes, className, cinema }) => {
  const rootClassName = classNames(classes.root, className);
  
  if (!cinema) return null;

  const cinemaImage = cinema.image
    ? cinema.image
    : 'https://source.unsplash.com/featured/?cinema';

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        Cinema Details
      </Typography>
      <div className={classes.content}>
        <div className={classes.imageWrapper}>
          <img alt="cinema" className={classes.image} src={cinemaImage} />
        </div>
        <div className={classes.fields}>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Name</Typography>
            <Typography variant="body1" className={classes.value}>{cinema.name}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>City</Typography>
            <Typography variant="body1" className={classes.value}>{cinema.city}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Ticket Price</Typography>
            <Typography variant="body1" className={classes.value}>{cinema.ticketPrice} € per movie</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Seats Available</Typography>
            <Typography variant="body1" className={classes.value}>{cinema.seatsAvailable} seats</Typography>
          </div>
          {cinema.seats && cinema.seats.length > 0 && (
            <div className={classes.field}>
              <Typography variant="subtitle2" className={classes.label}>Seat Layout</Typography>
              <Typography variant="body1" className={classes.value}>
                {cinema.seats.map((row, index) => (
                  <span key={index}>
                    Row {String.fromCharCode(65 + index)}: {row.length} seats
                    {index < cinema.seats.length - 1 && ', '}
                  </span>
                ))}
              </Typography>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default withStyles(styles)(ViewCinema);
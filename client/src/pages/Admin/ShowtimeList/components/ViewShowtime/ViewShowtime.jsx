import React from 'react';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Typography } from '@mui/material';
import styles from './styles';
import moment from 'moment';

const ViewShowtime = ({ classes, className, showtime }) => {
  const rootClassName = classNames(classes.root, className);
  
  if (!showtime) return null;

  const movieTitle = showtime.movieId && showtime.movieId.title ? showtime.movieId.title : 'Movie not found';
  const cinemaName = showtime.cinemaId && showtime.cinemaId.name ? showtime.cinemaId.name : 'Cinema not found';

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        Showtime Details
      </Typography>
      <div className={classes.fields}>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Movie</Typography>
          <Typography variant="body1" className={classes.value}>{movieTitle}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Cinema</Typography>
          <Typography variant="body1" className={classes.value}>{cinemaName}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Start Date</Typography>
          <Typography variant="body1" className={classes.value}>{moment(showtime.startDate).format('DD/MM/YYYY')}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>End Date</Typography>
          <Typography variant="body1" className={classes.value}>{moment(showtime.endDate).format('DD/MM/YYYY')}</Typography>
        </div>
        <div className={classes.field}>
          <Typography variant="subtitle2" className={classes.label}>Start Time</Typography>
          <Typography variant="body1" className={classes.value}>{showtime.startAt}</Typography>
        </div>
      </div>
    </div>
  );
};

export default withStyles(styles)(ViewShowtime);
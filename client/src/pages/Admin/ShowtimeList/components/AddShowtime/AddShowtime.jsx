import React, { useState, useEffect } from 'react';
import classNames from 'classnames';
import { useSelector, useDispatch } from 'react-redux';
import { Typography } from '@mui/material';
import { withStyles } from '@mui/styles';
import { Button, TextField, MenuItem } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

import styles from './styles';
import { addShowtime, updateShowtime } from '@/store/actions';

const AddShowtime = ({ classes, className, selectedShowtime }) => {
  const dispatch = useDispatch();
  
  const nowShowing = useSelector(state => state.movieState?.nowShowing || []);
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);

  const [formState, setFormState] = useState({
    startAt: '',
    startDate: dayjs(),
    endDate: dayjs().add(7, 'days'),
    movieId: '',
    cinemaId: ''
  });

  useEffect(() => {
    if (selectedShowtime) {
      const {
        startAt,
        startDate,
        endDate,
        movieId,
        cinemaId
      } = selectedShowtime;
      setFormState({
        startAt,
        startDate: dayjs(startDate),
        endDate: dayjs(endDate),
        movieId,
        cinemaId
      });
    }
  }, [selectedShowtime]);

  const handleFieldChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const onAddShowtime = () => {
    const { startAt, startDate, endDate, movieId, cinemaId } = formState;
    const showtime = {
      startAt,
      startDate: startDate.toDate(),
      endDate: endDate.toDate(),
      movieId,
      cinemaId
    };
    dispatch(addShowtime(showtime));
  };

  const onUpdateShowtime = () => {
    const { startAt, startDate, endDate, movieId, cinemaId } = formState;
    const showtime = {
      startAt,
      startDate: startDate.toDate(),
      endDate: endDate.toDate(),
      movieId,
      cinemaId
    };
    dispatch(updateShowtime(showtime, selectedShowtime._id));
  };

  const onFilterMaxDate = () => {
    const { movieId } = formState;
    const selectedMovie = nowShowing.find(movie => movie._id === movieId);
    if (selectedMovie) return dayjs(selectedMovie.endDate);
    return null;
  };

  const rootClassName = classNames(classes.root, className);
  const title = selectedShowtime
    ? 'Edit Showtime'
    : 'Add Showtime';
  const submitButton = selectedShowtime
    ? 'Update Showtime'
    : 'Save Details';
  const submitAction = selectedShowtime
    ? onUpdateShowtime
    : onAddShowtime;

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        {title}
      </Typography>
      <form autoComplete="off" noValidate>
        <div className={classes.field}>
          <TextField
            fullWidth
            select
            className={classes.textField}
            helperText="Please specify the Time"
            label="Time"
            margin="dense"
            required
            value={formState.startAt}
            variant="outlined"
            onChange={event =>
              handleFieldChange('startAt', event.target.value)
            }>
            {['18:00', '19:00', '20:00', '21:00', ' 22:00', '23:00'].map(
              time => (
                <MenuItem key={`time-${time}`} value={time}>
                  {time}
                </MenuItem>
              )
            )}
          </TextField>
        </div>
        <div className={classes.field}>
          <TextField
            fullWidth
            select
            className={classes.textField}
            label="Movie"
            margin="dense"
            required
            value={formState.movieId}
            variant="outlined"
            onChange={event =>
              handleFieldChange('movieId', event.target.value)
            }>
            {nowShowing.map(movie => (
              <MenuItem key={movie._id} value={movie._id}>
                {movie.title}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            select
            className={classes.textField}
            label="Cinema"
            margin="dense"
            required
            value={formState.cinemaId}
            variant="outlined"
            onChange={event =>
              handleFieldChange('cinemaId', event.target.value)
            }>
            {cinemas.map(cinema => (
              <MenuItem key={cinema._id} value={cinema._id}>
                {cinema.name}
              </MenuItem>
            ))}
          </TextField>
        </div>

        <div className={classes.field}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              className={classes.textField}
              inputVariant="outlined"
              margin="normal"
              label="Start Date"
              minDate={dayjs()}
              maxDate={onFilterMaxDate()}
              value={formState.startDate}
              onChange={date => handleFieldChange('startDate', date)}
            />

            <DatePicker
              className={classes.textField}
              inputVariant="outlined"
              margin="normal"
              label="End Date"
              minDate={formState.startDate}
              maxDate={onFilterMaxDate()}
              value={formState.endDate}
              onChange={date => handleFieldChange('endDate', date)}
            />
          </LocalizationProvider>
        </div>
      </form>

      <Button
        className={classes.buttonFooter}
        color="primary"
        variant="contained"
        onClick={submitAction}>
        {submitButton}
      </Button>
    </div>
  );
};

export default withStyles(styles)(AddShowtime);
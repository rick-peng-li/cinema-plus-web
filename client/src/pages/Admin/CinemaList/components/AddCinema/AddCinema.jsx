import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Button, TextField, Typography } from '@mui/material';
import styles from './styles';
import { Add } from '@mui/icons-material';
import {
  getCinemas,
  createCinemas,
  updateCinemas,
  removeCinemas
} from '@/store/actions';
import { FileUpload } from '@/components';

const AddCinema = ({ classes, className, editCinema }) => {
  const dispatch = useDispatch();
  
  const [formState, setFormState] = useState({
    _id: '',
    name: '',
    image: null,
    ticketPrice: '',
    city: '',
    seatsAvailable: '',
    seats: [],
    notification: {}
  });

  useEffect(() => {
    if (editCinema) {
      const { image, ...rest } = editCinema;
      setFormState(prev => ({ ...prev, ...rest }));
    }
  }, [editCinema]);

  const handleFieldChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const onSubmitAction = async type => {
    const {
      _id,
      name,
      image,
      ticketPrice,
      city,
      seatsAvailable,
      seats
    } = formState;
    const cinema = { name, ticketPrice, city, seatsAvailable, seats };
    let notification = {};
    type === 'create'
      ? (notification = await dispatch(createCinemas(image, cinema)))
      : type === 'update'
      ? (notification = await dispatch(updateCinemas(image, cinema, _id)))
      : (notification = await dispatch(removeCinemas(_id)));
    setFormState(prev => ({ ...prev, notification }));
    if (notification && notification.status === 'success') dispatch(getCinemas());
  };

  const handleSeatsChange = (index, value) => {
    if (value > 10) return;
    setFormState(prev => {
      const seats = [...prev.seats];
      seats[index] = Array.from({ length: value }, () => 0);
      return { ...prev, seats };
    });
  };

  const onAddSeatRow = () => {
    setFormState(prev => ({
      ...prev,
      seats: [...prev.seats, []]
    }));
  };

  const renderSeatFields = () => {
    const { seats } = formState;
    return (
      <>
        <div className={classes.field}>
          <Button onClick={onAddSeatRow}>
            <Add /> add Seats
          </Button>
        </div>
        {seats.length > 0 &&
          seats.map((seat, index) => (
            <div key={`seat-${index}-${seat.length}`} className={classes.field}>
              <TextField
                key={`new-seat-${index}`}
                className={classes.textField}
                label={
                  'Add number of seats for row : ' +
                  (index + 10).toString(36).toUpperCase()
                }
                margin="dense"
                required
                value={seat.length}
                variant="outlined"
                type="number"
                inputProps={{
                  min: 0,
                  max: 10
                }}
                onChange={event =>
                  handleSeatsChange(index, event.target.value)
                }
              />
            </div>
          ))}
      </>
    );
  };

  const rootClassName = classNames(classes.root, className);
  const mainTitle = editCinema ? 'Edit Cinema' : 'Add Cinema';
  const submitButton = editCinema
    ? 'Update Cinema'
    : 'Save Details';
  const submitAction = editCinema
    ? () => onSubmitAction('update')
    : () => onSubmitAction('create');

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        {mainTitle}
      </Typography>
      <form autoComplete="off" noValidate>
        <div className={classes.field}>
          <TextField
            className={classes.textField}
            helperText="Please specify the cinema name"
            label="Name"
            margin="dense"
            required
            value={formState.name}
            variant="outlined"
            onChange={event =>
              handleFieldChange('name', event.target.value)
            }
          />

          <TextField
            fullWidth
            className={classes.textField}
            label="City"
            margin="dense"
            required
            variant="outlined"
            value={formState.city}
            onChange={event =>
              handleFieldChange('city', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <FileUpload
            className={classes.textField}
            file={formState.image}
            onUpload={event => {
              const file = event.target.files[0];
              handleFieldChange('image', file);
            }}
          />
        </div>

        <div className={classes.field}>
          <TextField
            className={classes.textField}
            label="Ticket Price"
            margin="dense"
            type="number"
            value={formState.ticketPrice}
            variant="outlined"
            onChange={event =>
              handleFieldChange('ticketPrice', event.target.value)
            }
          />
          <TextField
            className={classes.textField}
            label="Seats Available"
            margin="dense"
            required
            value={formState.seatsAvailable}
            variant="outlined"
            onChange={event =>
              handleFieldChange('seatsAvailable', event.target.value)
            }
          />
        </div>
        {renderSeatFields()}
      </form>

      <Button
        className={classes.buttonFooter}
        color="primary"
        variant="contained"
        onClick={submitAction}>
        {submitButton}
      </Button>
      {editCinema && (
        <Button
          color="secondary"
          className={classes.buttonFooter}
          variant="contained"
          onClick={() => onSubmitAction('remove')}>
          Delete Cinema
        </Button>
      )}

      {formState.notification && formState.notification.status ? (
        formState.notification.status === 'success' ? (
          <Typography
            className={classes.infoMessage}
            color="primary"
            variant="caption">
            {formState.notification.message}
          </Typography>
        ) : (
          <Typography
            className={classes.infoMessage}
            color="error"
            variant="caption">
            {formState.notification.message}
          </Typography>
        )
      ) : null}
    </div>
  );
};

export default withStyles(styles)(AddCinema);
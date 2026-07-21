import React, { useState, useEffect } from 'react';
import classNames from 'classnames';
import { useSelector, useDispatch } from 'react-redux';
import { Typography, Select } from '@mui/material';
import { withStyles } from '@mui/styles';
import { Button, TextField, MenuItem } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import styles from './styles';
import { genreData, languageData } from '@/data/MovieDataService';
import {
  addMovie,
  updateMovie,
  removeMovie
} from '@/store/actions';
import FileUpload from '@/components/FileUpload/FileUpload';

const AddMovie = ({ classes, className, edit }) => {
  const dispatch = useDispatch();
  
  const movie = useSelector(state => state.movieState?.selectedMovie);

  const [formState, setFormState] = useState({
    title: '',
    image: null,
    genre: [],
    language: '',
    duration: '',
    description: '',
    director: '',
    cast: '',
    releaseDate: dayjs(),
    endDate: dayjs()
  });

  useEffect(() => {
    if (edit) {
      const {
        title,
        language,
        genre,
        director,
        cast,
        description,
        duration,
        releaseDate,
        endDate
      } = edit;
      setFormState({
        title,
        language,
        genre: genre.split(','),
        director,
        cast,
        description,
        duration,
        releaseDate: dayjs(releaseDate),
        endDate: dayjs(endDate)
      });
    }
  }, [edit]);

  useEffect(() => {
    if (movie) {
      const { title, genre, language } = movie;
      const genreArray = Array.isArray(genre) ? genre : (genre ? genre.split(',') : []);
      setFormState(prev => ({ ...prev, title, genre: genreArray, language }));
    }
  }, [movie]);

  const handleFieldChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const onAddMovie = () => {
    const { image, genre, releaseDate, endDate, ...rest } = formState;
    const movieData = { ...rest, genre: genre.join(','), releaseDate: releaseDate.toDate(), endDate: endDate.toDate() };
    dispatch(addMovie(image, movieData));
  };

  const onUpdateMovie = () => {
    const { image, genre, releaseDate, endDate, ...rest } = formState;
    const movieData = { ...rest, genre: genre.join(','), releaseDate: releaseDate.toDate(), endDate: endDate.toDate() };
    dispatch(updateMovie(edit._id, movieData, image));
  };

  const onRemoveMovie = () => {
    dispatch(removeMovie(edit._id));
  };

  const rootClassName = classNames(classes.root, className);
  const subtitle = edit ? 'Edit Movie' : 'Add Movie';
  const submitButton = edit ? 'Update Movie' : 'Save Details';
  const submitAction = edit ? onUpdateMovie : onAddMovie;

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        {subtitle}
      </Typography>
      <form autoComplete="off" noValidate>
        <div className={classes.field}>
          <TextField
            className={classes.textField}
            helperText="Please specify the title"
            label="Title"
            margin="dense"
            required
            value={formState.title}
            variant="outlined"
            onChange={event =>
              handleFieldChange('title', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <Select
            multiple
            displayEmpty
            className={classes.textField}
            label="Genre"
            margin="dense"
            required
            value={formState.genre}
            variant="outlined"
            onChange={event =>
              handleFieldChange('genre', event.target.value)
            }>
            {genreData.map((genreItem, index) => (
              <MenuItem key={genreItem + '-' + index} value={genreItem}>
                {genreItem}
              </MenuItem>
            ))}
          </Select>
        </div>
        <div className={classes.field}>
          <TextField
            fullWidth
            multiline
            className={classes.textField}
            label="Description"
            margin="dense"
            required
            variant="outlined"
            value={formState.description}
            onChange={event =>
              handleFieldChange('description', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <TextField
            select
            className={classes.textField}
            label="Language"
            margin="dense"
            required
            value={formState.language}
            variant="outlined"
            onChange={event =>
              handleFieldChange('language', event.target.value)
            }>
            {languageData.map((langItem, index) => (
              <MenuItem key={langItem + '-' + index} value={langItem}>
                {langItem}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            className={classes.textField}
            label="Duration"
            margin="dense"
            type="number"
            value={formState.duration}
            variant="outlined"
            onChange={event =>
              handleFieldChange('duration', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <TextField
            className={classes.textField}
            label="Director"
            margin="dense"
            required
            value={formState.director}
            variant="outlined"
            onChange={event =>
              handleFieldChange('director', event.target.value)
            }
          />
          <TextField
            className={classes.textField}
            label="Cast"
            margin="dense"
            required
            value={formState.cast}
            variant="outlined"
            onChange={event =>
              handleFieldChange('cast', event.target.value)
            }
          />
        </div>
        <div className={classes.field}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              className={classes.textField}
              inputVariant="outlined"
              margin="normal"
              label="Release Date"
              value={formState.releaseDate}
              onChange={date =>
                handleFieldChange('releaseDate', date)
              }
            />

            <DatePicker
              className={classes.textField}
              inputVariant="outlined"
              margin="normal"
              label="End Date"
              value={formState.endDate}
              onChange={date => handleFieldChange('endDate', date)}
            />
          </LocalizationProvider>
        </div>
        <div className={classes.field}>
          <FileUpload
            className={classes.upload}
            file={formState.image}
            onUpload={event => {
              const file = event.target.files[0];
              handleFieldChange('image', file);
            }}
          />
        </div>
      </form>

      <Button
        className={classes.buttonFooter}
        color="primary"
        variant="contained"
        onClick={submitAction}>
        {submitButton}
      </Button>
      {edit && (
        <Button
          color="secondary"
          className={classes.buttonFooter}
          variant="contained"
          onClick={onRemoveMovie}>
          Delete Movie
        </Button>
      )}
    </div>
  );
};

export default withStyles(styles)(AddMovie);
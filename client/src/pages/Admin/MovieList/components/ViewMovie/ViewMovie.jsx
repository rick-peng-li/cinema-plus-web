import React from 'react';
import classNames from 'classnames';
import { withStyles } from '@mui/styles';
import { Typography } from '@mui/material';
import styles from './styles';
import { genreData, languageData } from '@/data/MovieDataService';
import dayjs from 'dayjs';

const ViewMovie = ({ classes, className, movie }) => {
  const rootClassName = classNames(classes.root, className);
  
  if (!movie) return null;

  const genreArray = Array.isArray(movie.genre) ? movie.genre : (movie.genre ? movie.genre.split(',') : []);
  const genreNames = genreArray.map(g => genreData.find(item => item === g) || g).join(', ');
  const languageName = languageData.find(l => l === movie.language) || movie.language;

  return (
    <div className={rootClassName}>
      <Typography variant="h4" className={classes.title}>
        Movie Details
      </Typography>
      <div className={classes.content}>
        {movie.image && (
          <div className={classes.imageWrapper}>
            <img alt="movie" className={classes.image} src={movie.image} />
          </div>
        )}
        <div className={classes.fields}>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Title</Typography>
            <Typography variant="body1" className={classes.value}>{movie.title}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Genre</Typography>
            <Typography variant="body1" className={classes.value}>{genreNames}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Language</Typography>
            <Typography variant="body1" className={classes.value}>{languageName}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Duration</Typography>
            <Typography variant="body1" className={classes.value}>{movie.duration} minutes</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Director</Typography>
            <Typography variant="body1" className={classes.value}>{movie.director}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Cast</Typography>
            <Typography variant="body1" className={classes.value}>{movie.cast}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Release Date</Typography>
            <Typography variant="body1" className={classes.value}>{dayjs(movie.releaseDate).format('DD/MM/YYYY')}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>End Date</Typography>
            <Typography variant="body1" className={classes.value}>{dayjs(movie.endDate).format('DD/MM/YYYY')}</Typography>
          </div>
          <div className={classes.field}>
            <Typography variant="subtitle2" className={classes.label}>Description</Typography>
            <Typography variant="body1" className={classes.value}>{movie.description}</Typography>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withStyles(styles)(ViewMovie);
import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@mui/styles';
import Container from '@mui/material/Container';

import { Grid, GridList, Typography } from '@mui/material';
import styles from './styles';
import MovieCard from '@/pages/Public/MoviePage/components/MovieCard/MovieCard';

const LatestMovieList = props => {
  const { classes, movies } = props;

  return (
    <Container maxWidth="xl" className={classes.container}>
      <Grid
        className={classes.fullHeight}
        container
        alignItems="center"
        spacing={1}>
        <Grid item md={3} xs={12}>
          <div className={classes.title}>
            <Typography className={classes.h2} variant="h2" color="inherit">
              Latest Movies
            </Typography>
            <Typography className={classes.h4} variant="h4" color="inherit">
              Covering March & April 2019
            </Typography>
          </div>
        </Grid>
        <Grid item md={9} xs={12}>
          <GridList className={classes.gridList} cols={2.5}>
            {movies.map(movie => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </GridList>
        </Grid>
      </Grid>
    </Container>
  );
};

LatestMovieList.propTypes = {
  className: PropTypes.string,
  classes: PropTypes.object.isRequired,
  movies: PropTypes.array.isRequired
};

export default withStyles(styles)(LatestMovieList);

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box } from '@mui/material';
import { withStyles } from '@mui/styles';
import {
  getMovies,
  getShowtimes,
  getMovieSuggestion
} from '@/store/actions';
import MovieCarousel from '@/pages/Public/components/MovieCarousel/MovieCarousel';
import MovieBanner from '@/pages/Public/components/MovieBanner/MovieBanner';
import styles from './styles';

const HomePage = ({ classes }) => {
  const dispatch = useDispatch();
  
  const movies = useSelector(state => state.movieState?.movies || []);
  const randomMovie = useSelector(state => state.movieState?.randomMovie);
  const comingSoon = useSelector(state => state.movieState?.comingSoon || []);
  const nowShowing = useSelector(state => state.movieState?.nowShowing || []);
  const showtimes = useSelector(state => state.showtimeState?.showtimes || []);
  const suggested = useSelector(state => state.movieState?.suggested || []);
  const user = useSelector(state => state.authState?.user);

  useEffect(() => {
    if (!movies.length) dispatch(getMovies());
    if (!showtimes.length) dispatch(getShowtimes());
    if (user && !suggested.length) {
      dispatch(getMovieSuggestion(user.username));
    }
  }, []);

  useEffect(() => {
    if (user) {
      dispatch(getMovieSuggestion(user.username));
    }
  }, [user, dispatch]);

  return (
    <>
      <MovieBanner movie={randomMovie} height="1000px" />
      <Box height={60} />
      <MovieCarousel
        carouselClass={classes.carousel}
        title="Suggested for you"
        movies={suggested}
      />
      <MovieCarousel
        carouselClass={classes.carousel}
        title="Now Showing"
        to="/movie/category/nowShowing"
        movies={nowShowing}
      />
      <MovieCarousel
        carouselClass={classes.carousel}
        title="Coming Soon"
        to="/movie/category/comingSoon"
        movies={comingSoon}
      />
      {false && (
        <Box component="div" style={{ height: 500, display: 'flex' }}>
          <Box flex={7} style={{ background: '#131334' }} />
          <Box flex={5} style={{ background: '#010025' }} />
        </Box>
      )}
    </>
  );
};

export default withStyles(styles)(HomePage);
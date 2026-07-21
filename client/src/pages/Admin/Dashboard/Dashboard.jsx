import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Grid } from '@mui/material';
import { withStyles } from '@mui/styles';
import {
  TotalUsers,
  TotalCinemas,
  TotalMovies,
  TotalReservations,
  BestMovies,
  UsersByDevice
} from './components';
import {
  getUsers,
  getCinemas,
  getMovies,
  getReservations
} from '@/store/actions';

const styles = theme => ({
  root: {
    textAlign: 'center',
    padding: theme.spacing(4)
  }
});

const Dashboard = ({ classes }) => {
  const dispatch = useDispatch();
  
  const users = useSelector(state => state.userState?.users || []);
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);
  const movies = useSelector(state => state.movieState?.movies || []);
  const reservations = useSelector(state => state.reservationState?.reservations || []);

  useEffect(() => {
    dispatch(getUsers());
    dispatch(getCinemas());
    dispatch(getMovies());
    dispatch(getReservations());
  }, [dispatch]);

  const getBestMovies = (reservations, movies, total = 5) => {
    const reservationCounter = reservations.map(reservation => ({
      movieId: reservation.movieId,
      count: reservations.filter(r => r.movieId === reservation.movieId).length
    }));

    const result = [];
    const map = new Map();
    for (const item of reservationCounter) {
      if (!map.has(item.movieId)) {
        map.set(item.movieId, true);
        result.push({
          movieId: item.movieId,
          count: item.count
        });
      }
    }
    return result
      .sort((a, b) => b.count - a.count)
      .slice(0, total)
      .map(res => ({
        movie: movies.find(movie => movie._id === res.movieId),
        count: res.count
      }));
  };

  return (
    <div className={classes.root}>
      <Grid container spacing={4}>
        <Grid item lg={3} sm={6} xl={3} xs={12}>
          <TotalUsers users={users.length} />
        </Grid>
        <Grid item lg={3} sm={6} xl={3} xs={12}>
          <TotalCinemas cinemas={cinemas.length} />
        </Grid>
        <Grid item lg={3} sm={6} xl={3} xs={12}>
          <TotalMovies movies={movies.length} />
        </Grid>
        <Grid item lg={3} sm={6} xl={3} xs={12}>
          <TotalReservations reservations={reservations.length} />
        </Grid>
        <Grid item lg={8} md={12} xl={9} xs={12}>
          <BestMovies bestMovies={getBestMovies(reservations, movies, 5)} />
        </Grid>
        <Grid item lg={4} md={6} xl={3} xs={12}>
          <UsersByDevice />
        </Grid>
      </Grid>
    </div>
  );
};

export default withStyles(styles)(Dashboard);
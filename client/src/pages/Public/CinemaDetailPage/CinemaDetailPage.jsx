import React, { useEffect, useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Grid, Typography, Container, Card, CardContent, Box, Button, Paper, Chip, Divider } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { getCinemas, getShowtimes, getMovies } from '@/store/actions';
import { LocationOn, Phone, Movie, Schedule, CalendarToday, Star, ArrowBack, AccessTime, EventSeat, CreditCard } from '@mui/icons-material';

const useStyles = makeStyles(theme => ({
  header: {
    marginTop: theme.spacing(12),
    marginBottom: theme.spacing(4)
  },
  backButton: {
    marginBottom: theme.spacing(2)
  },
  cinemaImage: {
    width: '100%',
    height: 300,
    objectFit: 'cover',
    borderRadius: theme.spacing(2)
  },
  cinemaName: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginTop: theme.spacing(3)
  },
  cinemaInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginTop: theme.spacing(2),
    color: theme.palette.text.secondary
  },
  infoIcon: {
    fontSize: '1.2rem',
    color: theme.palette.primary.main
  },
  statsGrid: {
    marginTop: theme.spacing(4)
  },
  statCard: {
    textAlign: 'center',
    padding: theme.spacing(3),
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.common.white
  },
  statIcon: {
    fontSize: '2rem',
    marginBottom: theme.spacing(1)
  },
  statValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold'
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginTop: theme.spacing(6),
    marginBottom: theme.spacing(3),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1)
  },
  showtimeCard: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(2)
  },
  showtimeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  movieTitle: {
    fontWeight: 'bold'
  },
  showtimeInfo: {
    display: 'flex',
    gap: theme.spacing(4),
    marginTop: theme.spacing(2),
    flexWrap: 'wrap'
  },
  timeSlots: {
    display: 'flex',
    gap: theme.spacing(2),
    marginTop: theme.spacing(3),
    flexWrap: 'wrap'
  },
  timeButton: {
    padding: theme.spacing(1.5, 3),
    borderRadius: theme.spacing(1)
  },
  emptyState: {
    textAlign: 'center',
    padding: theme.spacing(8),
    color: theme.palette.text.secondary
  },
  chip: {
    margin: theme.spacing(0.5)
  }
}));

function CinemaDetailPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cinemaId } = useParams();
  const classes = useStyles();

  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);
  const showtimes = useSelector(state => state.showtimeState?.showtimes || []);
  const movies = useSelector(state => state.movieState?.movies || []);

  useEffect(() => {
    if (!cinemas.length) dispatch(getCinemas());
    if (!showtimes.length) dispatch(getShowtimes());
    if (!movies.length) dispatch(getMovies());
  }, [cinemas.length, showtimes.length, movies.length, dispatch]);

  const cinema = useMemo(() => {
    return cinemas.find(c => c._id === cinemaId);
  }, [cinemas, cinemaId]);

  const cinemaShowtimes = useMemo(() => {
    if (!cinema) return [];
    return showtimes.filter(s => s.cinemaId === cinemaId);
  }, [showtimes, cinemaId, cinema]);

  const groupedShowtimes = useMemo(() => {
    const groups = {};
    cinemaShowtimes.forEach(showtime => {
      const movie = movies.find(m => m._id === showtime.movieId);
      if (movie) {
        if (!groups[movie._id]) {
          groups[movie._id] = {
            movie,
            showtimes: []
          };
        }
        groups[movie._id].showtimes.push(showtime);
      }
    });
    return Object.values(groups);
  }, [cinemaShowtimes, movies]);

  const seatsOccupied = useMemo(() => {
    if (!cinema) return 0;
    return cinema.seats - cinema.seatsAvailable;
  }, [cinema]);

  const todayShowtimes = useMemo(() => {
    const today = new Date().toDateString();
    return groupedShowtimes.filter(g => {
      return g.showtimes.some(s => new Date(s.startDate).toDateString() === today);
    });
  }, [groupedShowtimes]);

  if (!cinema) {
    return (
      <Container maxWidth="md">
        <Box className={classes.emptyState}>
          <LocationOn style={{ fontSize: '4rem', marginBottom: theme => theme.spacing(2) }} />
          <Typography variant="h5" color="inherit" gutterBottom>Cinema not found</Typography>
          <Typography variant="body1" color="textSecondary">The cinema you are looking for does not exist</Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/cinemas')}
            style={{ marginTop: theme => theme.spacing(3) }}
          >
            Browse Cinemas
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Button
            className={classes.backButton}
            onClick={() => navigate('/cinemas')}
            startIcon={<ArrowBack />}
          >
            Back to Cinemas
          </Button>
        </Grid>

        <Grid item xs={12}>
          <Typography className={classes.cinemaName} variant="h3" color="inherit">
            {cinema.name}
          </Typography>
          <div className={classes.cinemaInfo}>
            <LocationOn className={classes.infoIcon} />
            <Typography variant="body1">{cinema.city}</Typography>
          </div>
          <div className={classes.cinemaInfo}>
            <CreditCard className={classes.infoIcon} />
            <Typography variant="body1">Ticket Price: ${cinema.ticketPrice}</Typography>
          </div>
        </Grid>

        <Grid item xs={12}>
          <Grid container spacing={3} className={classes.statsGrid}>
            <Grid item xs={6} md={3}>
              <Card className={classes.statCard}>
                <EventSeat className={classes.statIcon} />
                <Typography className={classes.statValue}>{cinema.seats}</Typography>
                <Typography variant="body2">Total Seats</Typography>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card className={classes.statCard}>
                <AccessTime className={classes.statIcon} />
                <Typography className={classes.statValue}>{cinema.seatsAvailable}</Typography>
                <Typography variant="body2">Available</Typography>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card className={classes.statCard}>
                <Schedule className={classes.statIcon} />
                <Typography className={classes.statValue}>{seatsOccupied}</Typography>
                <Typography variant="body2">Occupied</Typography>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card className={classes.statCard}>
                <Movie className={classes.statIcon} />
                <Typography className={classes.statValue}>{groupedShowtimes.length}</Typography>
                <Typography variant="body2">Movies Playing</Typography>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Divider />
        </Grid>

        <Grid item xs={12}>
          <Typography className={classes.sectionTitle}>
            <CalendarToday />
            Today's Showtimes
          </Typography>
        </Grid>

        {todayShowtimes.length > 0 ? (
          todayShowtimes.map(group => (
            <Grid key={group.movie._id} item xs={12}>
              <Paper className={classes.showtimeCard}>
                <div className={classes.showtimeHeader}>
                  <Typography className={classes.movieTitle} variant="h6">
                    {group.movie.title}
                  </Typography>
                  <div>
                    <Chip
                      label={group.movie.genre}
                      className={classes.chip}
                      color="primary"
                    />
                    <Chip
                      label={group.movie.language}
                      className={classes.chip}
                    />
                  </div>
                </div>
                <div className={classes.showtimeInfo}>
                  <div className={classes.cinemaInfo}>
                    <Clock className={classes.infoIcon} />
                    <Typography variant="body1">{group.movie.duration} mins</Typography>
                  </div>
                  <div className={classes.cinemaInfo}>
                    <Star className={classes.infoIcon} />
                    <Typography variant="body1">Director: {group.movie.director}</Typography>
                  </div>
                </div>
                <Typography variant="body2" color="textSecondary" style={{ marginTop: theme => theme.spacing(2) }}>
                  Cast: {group.movie.cast.join(', ')}
                </Typography>
                <div className={classes.timeSlots}>
                  {group.showtimes.map(showtime => (
                    <Button
                      key={showtime._id}
                      className={classes.timeButton}
                      variant="contained"
                      color="primary"
                      onClick={() => navigate(`/movie/booking/${showtime.movieId}?cinema=${cinemaId}&showtime=${showtime._id}`)}
                    >
                      {showtime.startAt}
                    </Button>
                  ))}
                </div>
              </Paper>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box className={classes.emptyState}>
              <Schedule style={{ fontSize: '4rem', marginBottom: theme => theme.spacing(2) }} />
              <Typography variant="h5" color="inherit" gutterBottom>No showtimes today</Typography>
              <Typography variant="body1" color="textSecondary">Check back later for upcoming showtimes</Typography>
            </Box>
          </Grid>
        )}

        {groupedShowtimes.length > todayShowtimes.length && (
          <>
            <Grid item xs={12}>
              <Typography className={classes.sectionTitle}>
                <CalendarToday />
                Upcoming Showtimes
              </Typography>
            </Grid>
            {(groupedShowtimes.filter(g => !todayShowtimes.includes(g))).map(group => (
              <Grid key={group.movie._id} item xs={12}>
                <Paper className={classes.showtimeCard}>
                  <div className={classes.showtimeHeader}>
                    <Typography className={classes.movieTitle} variant="h6">
                      {group.movie.title}
                    </Typography>
                    <div>
                      <Chip
                        label={group.movie.genre}
                        className={classes.chip}
                        color="primary"
                      />
                    </div>
                  </div>
                  <Typography variant="body2" color="textSecondary">
                    Showing from {new Date(group.showtimes[0]?.startDate).toLocaleDateString()}
                  </Typography>
                  <div className={classes.timeSlots}>
                    {group.showtimes.slice(0, 5).map(showtime => (
                      <Button
                        key={showtime._id}
                        className={classes.timeButton}
                        variant="outlined"
                        color="primary"
                        onClick={() => navigate(`/movie/booking/${showtime.movieId}?cinema=${cinemaId}&showtime=${showtime._id}`)}
                      >
                        {new Date(showtime.startDate).toLocaleDateString()} - {showtime.startAt}
                      </Button>
                    ))}
                  </div>
                </Paper>
              </Grid>
            ))}
          </>
        )}
      </Grid>
    </Container>
  );
}

export default CinemaDetailPage;

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Grid, Typography, Container, Paper, Box, Divider } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { LocationOn, Movie, Receipt, Star, AccessTime } from '@mui/icons-material';
import { getCinemas } from '@/store/actions';
import CinemaCard from '@/pages/Public/components/CinemaCard/CinemaCard';

const useStyles = makeStyles(theme => ({
  title: {
    fontSize: '3rem',
    lineHeight: '3rem',
    textAlign: 'center',
    marginBottom: theme.spacing(2)
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: theme.spacing(6),
    color: theme.palette.text.secondary
  },
  statsGrid: {
    marginBottom: theme.spacing(6)
  },
  statCard: {
    textAlign: 'center',
    padding: theme.spacing(4),
    backgroundColor: theme.palette.background.default
  },
  statIcon: {
    fontSize: '2.5rem',
    color: theme.palette.primary.main,
    marginBottom: theme.spacing(2)
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: theme.palette.text.primary
  },
  statLabel: {
    color: theme.palette.text.secondary
  },
  infoSection: {
    padding: theme.spacing(6),
    backgroundColor: theme.palette.background.default,
    marginBottom: theme.spacing(6)
  },
  infoTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: theme.spacing(3)
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),
    marginBottom: theme.spacing(3)
  },
  infoIcon: {
    fontSize: '1.5rem',
    color: theme.palette.primary.main
  },
  emptyState: {
    textAlign: 'center',
    padding: theme.spacing(12),
    color: theme.palette.text.secondary
  },
  emptyIcon: {
    fontSize: '5rem',
    marginBottom: theme.spacing(3),
    opacity: 0.5
  }
}));

function CinemasPage() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);
  
  useEffect(() => {
    if (!cinemas.length) dispatch(getCinemas());
  }, [cinemas, dispatch]);

  const totalSeats = cinemas.reduce((sum, cinema) => sum + (cinema.seats || 0), 0);
  const avgReceiptPrice = cinemas.length > 0 
    ? (cinemas.reduce((sum, cinema) => sum + (cinema.ticketPrice || 0), 0) / cinemas.length).toFixed(2)
    : '0.00';

  return (
    <Container maxWidth="xl">
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography className={classes.title} variant="h2" color="inherit">
            Our Cinemas
          </Typography>
          <Typography className={classes.subtitle} variant="body1">
            Find the perfect cinema near you for an unforgettable movie experience
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <Grid container spacing={3} className={classes.statsGrid}>
            <Grid item xs={6} md={4}>
              <Paper className={classes.statCard}>
                <LocationOn className={classes.statIcon} />
                <Typography className={classes.statValue} variant="h4">
                  {cinemas.length}
                </Typography>
                <Typography className={classes.statLabel} variant="body2">
                  Cinemas
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={6} md={4}>
              <Paper className={classes.statCard}>
                <Movie className={classes.statIcon} />
                <Typography className={classes.statValue} variant="h4">
                  {totalSeats}
                </Typography>
                <Typography className={classes.statLabel} variant="body2">
                  Total Seats
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={6} md={4}>
              <Paper className={classes.statCard}>
                <Receipt className={classes.statIcon} />
                <Typography className={classes.statValue} variant="h4">
                  ${avgReceiptPrice}
                </Typography>
                <Typography className={classes.statLabel} variant="body2">
                  Avg Receipt Price
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Paper className={classes.infoSection}>
            <Typography className={classes.infoTitle} variant="h5">
              Why Choose Cinema +?
            </Typography>
            <div className={classes.infoItem}>
              <Star className={classes.infoIcon} />
              <div>
                <Typography variant="h6" color="inherit">Premium Experience</Typography>
                <Typography variant="body2" color="textSecondary">
                  Enjoy state-of-the-art facilities and comfortable seating
                </Typography>
              </div>
            </div>
            <div className={classes.infoItem}>
              <AccessTime className={classes.infoIcon} />
              <div>
                <Typography variant="h6" color="inherit">Flexible Showtimes</Typography>
                <Typography variant="body2" color="textSecondary">
                  Multiple showtimes daily to fit your schedule
                </Typography>
              </div>
            </div>
            <div className={classes.infoItem}>
              <Receipt className={classes.infoIcon} />
              <div>
                <Typography variant="h6" color="inherit">Affordable Prices</Typography>
                <Typography variant="body2" color="textSecondary">
                  Competitive ticket prices with frequent promotions
                </Typography>
              </div>
            </div>
          </Paper>
        </Grid>

        {cinemas.length > 0 ? (
          <>
            <Grid item xs={12}>
              <Typography variant="h5" color="inherit" style={{ marginBottom: 24 }}>
                Browse Our Cinemas
              </Typography>
            </Grid>
            <Grid
              container
              xs={12}
              alignItems="center"
              justifyContent="flex-start"
              spacing={3}>
              {cinemas.map(cinema => (
                <Grid key={cinema._id} item xs={12} md={4} lg={3}>
                  <CinemaCard cinema={cinema} />
                </Grid>
              ))}
            </Grid>
          </>
        ) : (
          <Grid item xs={12}>
            <Box className={classes.emptyState}>
              <LocationOn className={classes.emptyIcon} />
              <Typography variant="h5" color="inherit" gutterBottom>
                No Cinemas Available
              </Typography>
              <Typography variant="body1" color="textSecondary">
                We are working to add more cinemas in your area. Check back later!
              </Typography>
            </Box>
          </Grid>
        )}

        <Grid item xs={12}>
          <Divider />
        </Grid>

        <Grid item xs={12}>
          <Paper className={classes.infoSection}>
            <Typography className={classes.infoTitle} variant="h5">
              How to Find Us
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Our cinemas are located in major cities across the country. Use the search feature 
              or browse our list to find the nearest cinema to you. Each cinema page shows 
              detailed information including address, contact details, and current showtimes.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default CinemasPage;
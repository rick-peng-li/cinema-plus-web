import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Grid, Typography, Container, Card, CardContent, Button, Box, Divider, Paper } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { CheckCircle, XCircle, CalendarToday, Clock, MapPin, Ticket, ArrowLeft } from '@mui/icons-material';

const useStyles = makeStyles(theme => ({
  title: {
    fontSize: '3rem',
    lineHeight: '3rem',
    textAlign: 'center',
    textTransform: 'capitalize',
    marginBottom: theme.spacing(6)
  },
  card: {
    padding: theme.spacing(4),
    marginTop: theme.spacing(4)
  },
  successIcon: {
    fontSize: '5rem',
    color: theme.palette.success.main,
    textAlign: 'center',
    display: 'block',
    marginBottom: theme.spacing(3)
  },
  errorIcon: {
    fontSize: '5rem',
    color: theme.palette.error.main,
    textAlign: 'center',
    display: 'block',
    marginBottom: theme.spacing(3)
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),
    padding: theme.spacing(2),
    borderRadius: theme.spacing(1),
    backgroundColor: theme.palette.background.default
  },
  infoIcon: {
    color: theme.palette.primary.main
  },
  infoLabel: {
    fontWeight: 'bold',
    marginRight: theme.spacing(2)
  },
  actionButtons: {
    display: 'flex',
    gap: theme.spacing(2),
    marginTop: theme.spacing(4),
    justifyContent: 'center'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(12)
  },
  spinner: {
    width: theme.spacing(8),
    height: theme.spacing(8),
    marginBottom: theme.spacing(4)
  }
}));

function Checkin() {
  const { reservationId } = useParams();
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkinReservations(reservationId);
  }, [reservationId]);

  const checkinReservations = async id => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('jwtToken');
      const url = '/reservations/checkin/' + id;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setReservation(data);
      } else {
        setError(data.message || 'Failed to check in');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const classes = useStyles();

  if (loading) {
    return (
      <Container maxWidth="md">
        <Box className={classes.loadingContainer}>
          <Typography variant="h5" color="inherit">Checking in...</Typography>
          <Typography variant="body1" color="textSecondary" style={{ marginTop: theme => theme.spacing(2) }}>
            Please wait while we process your check-in
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Grid container spacing={4}>
          <Grid item xs={12}>
            <Typography className={classes.title} variant="h2" color="inherit">
              Check In
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Paper className={classes.card}>
              <XCircle className={classes.errorIcon} />
              <Typography variant="h5" color="error" align="center" gutterBottom>
                Check-in Failed
              </Typography>
              <Typography variant="body1" color="textSecondary" align="center">
                {error}
              </Typography>
              <div className={classes.actionButtons}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => checkinReservations(reservationId)}
                  startIcon={<CheckCircle />}
                >
                  Retry
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => navigate('/mydashboard')}
                  startIcon={<ArrowLeft />}
                >
                  Back to Dashboard
                </Button>
              </div>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography className={classes.title} variant="h2" color="inherit">
            Check In
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <Paper className={classes.card}>
            <CheckCircle className={classes.successIcon} />
            
            <Typography variant="h4" color="primary" align="center" gutterBottom>
              Check-in Successful!
            </Typography>
            
            <Typography variant="body1" color="inherit" align="center" style={{ marginBottom: theme => theme.spacing(6) }}>
              Welcome, {reservation.username}! Your reservation has been confirmed.
            </Typography>

            <Divider style={{ marginBottom: theme => theme.spacing(4) }} />

            <Typography variant="h6" color="inherit" style={{ marginBottom: theme => theme.spacing(3) }}>
              Reservation Details
            </Typography>

            <div className={classes.infoItem}>
              <Ticket className={classes.infoIcon} />
              <span className={classes.infoLabel}>Reservation ID:</span>
              <Typography variant="body1">{reservation._id}</Typography>
            </div>

            <div className={classes.infoItem}>
              <CalendarToday className={classes.infoIcon} />
              <span className={classes.infoLabel}>Date:</span>
              <Typography variant="body1">{new Date(reservation.date).toLocaleDateString()}</Typography>
            </div>

            <div className={classes.infoItem}>
              <Clock className={classes.infoIcon} />
              <span className={classes.infoLabel}>Time:</span>
              <Typography variant="body1">{reservation.startAt}</Typography>
            </div>

            <div className={classes.infoItem}>
              <MapPin className={classes.infoIcon} />
              <span className={classes.infoLabel}>Cinema:</span>
              <Typography variant="body1">{reservation.cinemaId}</Typography>
            </div>

            <div className={classes.infoItem}>
              <Ticket className={classes.infoIcon} />
              <span className={classes.infoLabel}>Ticket Price:</span>
              <Typography variant="body1">${reservation.ticketPrice}</Typography>
            </div>

            <div className={classes.infoItem}>
              <Ticket className={classes.infoIcon} />
              <span className={classes.infoLabel}>Total:</span>
              <Typography variant="body1" style={{ fontWeight: 'bold', color: theme => theme.palette.primary.main }}>
                ${reservation.total}
              </Typography>
            </div>

            <Divider style={{ margin: theme => `${theme.spacing(4)} 0` }} />

            <Typography variant="body2" color="textSecondary" align="center">
              Please keep your reservation details for reference. Enjoy your movie!
            </Typography>

            <div className={classes.actionButtons}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/mydashboard')}
                startIcon={<ArrowLeft />}
              >
                Back to Dashboard
              </Button>
            </div>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Checkin;
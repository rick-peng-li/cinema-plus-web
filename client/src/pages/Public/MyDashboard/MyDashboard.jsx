import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Tabs, Tab, Typography, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { getMovies, getReservations, getCinemas } from '@/store/actions';
import { Profile, Orders, Settings } from './components';

const useStyles = makeStyles(theme => ({
  root: {
    padding: theme.spacing(4)
  },
  tabs: {
    borderBottom: `1px solid ${theme.palette?.border || '#DFE3E8'}`,
    marginBottom: theme.spacing(4)
  },
  tab: {
    fontSize: '1rem',
    fontWeight: 500,
    color: theme.palette?.text?.secondary || '#6B7280',
    '&.Mui-selected': {
      color: theme.palette?.primary?.main || '#0767DB',
      fontWeight: 600
    }
  },
  greeting: {
    marginBottom: theme.spacing(4),
    color: theme.palette?.text?.primary || '#1E293B'
  }
}));

function MyDashboard() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState(0);
  
  const user = useSelector(state => state.authState?.user);
  const reservations = useSelector(state => state.reservationState?.reservations || []);
  const movies = useSelector(state => state.movieState?.movies || []);
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);

  useEffect(() => {
    dispatch(getMovies());
    dispatch(getReservations());
    dispatch(getCinemas());
  }, [dispatch]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const myReservations = reservations.filter(
    reservation => reservation.username === user?.username
  );

  return (
    <Container maxWidth="lg">
      <div className={classes.root}>
        <Typography variant="h4" className={classes.greeting}>
          Welcome back, {user?.name || 'Guest'}!
        </Typography>
        
        <Tabs
          className={classes.tabs}
          value={activeTab}
          onChange={handleTabChange}
          variant="fullWidth">
          <Tab
            className={classes.tab}
            label="Personal Information"
            icon={<span style={{ marginRight: 8 }}>👤</span>}
            iconPosition="start"
          />
          <Tab
            className={classes.tab}
            label="My Orders"
            icon={<span style={{ marginRight: 8 }}>🎟️</span>}
            iconPosition="start"
          />
          <Tab
            className={classes.tab}
            label="Settings"
            icon={<span style={{ marginRight: 8 }}>⚙️</span>}
            iconPosition="start"
          />
        </Tabs>
        
        <Box>
          {activeTab === 0 && <Profile />}
          {activeTab === 1 && (
            <Orders
              reservations={myReservations}
              movies={movies}
              cinemas={cinemas}
            />
          )}
          {activeTab === 2 && <Settings />}
        </Box>
      </div>
    </Container>
  );
}

export default MyDashboard;
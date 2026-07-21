import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { withStyles } from '@mui/styles';
import styles from './styles';
import { ReservationsToolbar, ReservationsTable } from './components';
import ViewReservation from './components/ViewReservation/ViewReservation';
import { getReservations, getMovies, getCinemas, removeReservation, checkinReservation } from '@/store/actions';
import { ResponsiveDialog } from '@/components';
import ReservationsCalendar from './components/ReservationsCalendar/ReservationsCalendar';
import { match } from '@/utils';

const ReservationList = ({ classes }) => {
  const dispatch = useDispatch();
  const [mode, setMode] = useState('list');
  const [search, setSearch] = useState('');
  const [viewReservation, setViewReservation] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [reservationToDelete, setReservationToDelete] = useState(null);
  
  const reservations = useSelector(state => state.reservationState?.reservations || []);
  const movies = useSelector(state => state.movieState?.movies || []);
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);

  useEffect(() => {
    dispatch(getReservations());
    dispatch(getMovies());
    dispatch(getCinemas());
  }, [dispatch]);

  const onChangeMode = () => {
    setMode(prev => prev === 'grid' ? 'list' : 'grid');
  };

  const onChangeSearch = e => {
    setSearch(e.target.value);
  };

  const handleDelete = (reservationId) => {
    setReservationToDelete(reservationId);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    await dispatch(removeReservation(reservationToDelete));
    dispatch(getReservations());
    setOpenDeleteDialog(false);
    setReservationToDelete(null);
  };

  const handleCheckin = async (reservationId) => {
    await dispatch(checkinReservation(reservationId));
    dispatch(getReservations());
  };

  const handleEdit = (reservation) => {
    console.log('Edit reservation:', reservation);
  };

  const handleView = (reservation) => {
    setViewReservation(reservation);
  };

  const filteredReservations = match(search, reservations, 'phone');

  return (
    <div className={classes.root}>
      <ReservationsToolbar
        reservations={filteredReservations}
        search={search}
        onChangeSearch={onChangeSearch}
        mode={mode}
        onChangeMode={onChangeMode}
      />
      <div className={classes.content}>
        {!filteredReservations.length ? (
          <div className={classes.progressWrapper}>
            <CircularProgress />
          </div>
        ) : mode === 'list' ? (
          <ReservationsTable
            reservations={filteredReservations}
            movies={movies}
            cinemas={cinemas}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
            onCheckin={handleCheckin}
          />
        ) : (
          <ReservationsCalendar
            reservations={filteredReservations}
            movies={movies}
            cinemas={cinemas}
          />
        )}
      </div>
      <ResponsiveDialog
        id="View-reservation"
        open={Boolean(viewReservation)}
        handleClose={() => setViewReservation(null)}>
        <ViewReservation 
          reservation={viewReservation} 
          movies={movies} 
          cinemas={cinemas} 
        />
      </ResponsiveDialog>
      <Dialog
        open={openDeleteDialog}
        onClose={() => { setOpenDeleteDialog(false); setReservationToDelete(null); }}
        aria-labelledby="delete-dialog-title">
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography variant="body1">Are you sure you want to delete this reservation?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setOpenDeleteDialog(false); setReservationToDelete(null); }} color="primary">
            Cancel
          </Button>
          <Button onClick={confirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default withStyles(styles)(ReservationList);
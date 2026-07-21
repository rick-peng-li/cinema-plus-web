import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Typography, Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import { withStyles } from '@mui/styles';
import styles from './styles';
import { AddShowtime, ShowtimesToolbar, ShowtimesTable } from './components';
import ViewShowtime from './components/ViewShowtime/ViewShowtime';
import {
  getShowtimes,
  toggleDialog,
  selectShowtime,
  selectAllShowtimes,
  deleteShowtime,
  getMovies,
  getCinemas
} from '@/store/actions';
import { ResponsiveDialog } from '@/components';

const ShowtimeList = ({ classes }) => {
  const dispatch = useDispatch();
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [viewShowtime, setViewShowtime] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [showtimeToDelete, setShowtimeToDelete] = useState(null);
  
  const showtimes = useSelector(state => state.showtimeState?.showtimes || []);
  const selectedShowtimes = useSelector(state => state.showtimeState?.selectedShowtimes || []);
  const openDialog = useSelector(state => state.showtimeState?.openDialog);
  const movies = useSelector(state => state.movieState?.movies || []);
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);

  useEffect(() => {
    dispatch(getShowtimes());
    dispatch(getMovies());
    dispatch(getCinemas());
  }, [dispatch]);

  const handleDeleteShowtime = () => {
    setShowtimeToDelete(selectedShowtimes);
    setOpenDeleteDialog(true);
  };

  const confirmBatchDelete = async () => {
    for (const id of showtimeToDelete) {
      await dispatch(deleteShowtime(id));
    }
    dispatch(getShowtimes());
    setOpenDeleteDialog(false);
    setShowtimeToDelete(null);
  };

  const handleEdit = (showtime) => {
    setSelectedShowtime(showtime);
    dispatch(toggleDialog());
  };

  const handleDelete = (showtimeId) => {
    setShowtimeToDelete([showtimeId]);
    setOpenDeleteDialog(true);
  };

  const handleView = (showtime) => {
    setViewShowtime(showtime);
  };

  return (
    <div className={classes.root}>
      <ShowtimesToolbar
        selectedShowtimes={selectedShowtimes}
        toggleDialog={() => { setSelectedShowtime(null); dispatch(toggleDialog()); }}
        deleteShowtime={handleDeleteShowtime}
      />
      <div className={classes.content}>
        {!showtimes.length ? (
          <Typography variant="h6">There are no showtimes</Typography>
        ) : (
          <ShowtimesTable
            onSelectShowtime={showtime => dispatch(selectShowtime(showtime))}
            selectedShowtimes={selectedShowtimes}
            selectAllShowtimes={() => dispatch(selectAllShowtimes())}
            showtimes={showtimes}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
          />
        )}
      </div>
      <ResponsiveDialog
        id="Add-showtime"
        open={openDialog}
        handleClose={() => dispatch(toggleDialog())}>
        <AddShowtime
          selectedShowtime={selectedShowtime || showtimes.find(
            showtime => showtime._id === selectedShowtimes[0]
          )}
        />
      </ResponsiveDialog>
      <ResponsiveDialog
        id="View-showtime"
        open={Boolean(viewShowtime)}
        handleClose={() => setViewShowtime(null)}>
        <ViewShowtime showtime={viewShowtime} />
      </ResponsiveDialog>
      <Dialog
        open={openDeleteDialog}
        onClose={() => { setOpenDeleteDialog(false); setShowtimeToDelete(null); }}
        aria-labelledby="delete-dialog-title">
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete {showtimeToDelete && showtimeToDelete.length > 1 ? 'these showtimes' : 'this showtime'}?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setOpenDeleteDialog(false); setShowtimeToDelete(null); }} color="primary">
            Cancel
          </Button>
          <Button onClick={confirmBatchDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default withStyles(styles)(ShowtimeList);
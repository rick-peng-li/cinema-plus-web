import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCinemas, removeCinemas } from '@/store/actions';
import { withStyles } from '@mui/styles';
import { CircularProgress, Grid, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { AddCinema, CinemaToolbar } from './components';
import { ResponsiveDialog } from '@/components';
import styles from './styles';
import CinemaCard from '@/pages/Public/components/CinemaCard/CinemaCard';
import ViewCinema from './components/ViewCinema/ViewCinema';
import { match } from '@/utils';

const CinemaList = ({ classes }) => {
  const dispatch = useDispatch();
  const [editCinema, setEditCinema] = useState(null);
  const [viewCinema, setViewCinema] = useState(null);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [cinemaToDelete, setCinemaToDelete] = useState(null);
  const [search, setSearch] = useState('');
  
  const cinemas = useSelector(state => state.cinemaState?.cinemas || []);

  useEffect(() => {
    dispatch(getCinemas());
  }, [dispatch]);

  const openEditDialogHandler = cinema => {
    setOpenEditDialog(true);
    setEditCinema(cinema);
  };

  const closeEditDialog = () => {
    setOpenEditDialog(false);
    setEditCinema(null);
  };

  const handleDelete = (cinemaId) => {
    setCinemaToDelete(cinemaId);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    await dispatch(removeCinemas(cinemaToDelete));
    dispatch(getCinemas());
    setOpenDeleteDialog(false);
    setCinemaToDelete(null);
  };

  const handleView = (cinema) => {
    setViewCinema(cinema);
  };

  const filteredCinemas = match(search, cinemas, 'name');

  return (
    <div className={classes.root}>
      <CinemaToolbar
        search={search}
        onChangeSearch={e => setSearch(e.target.value)}
      />
      <div className={classes.content}>
        {filteredCinemas.length === 0 ? (
          <CircularProgress />
        ) : (
          <Grid container spacing={3}>
            {filteredCinemas.map(cinema => (
              <Grid
                item
                key={cinema._id}
                lg={4}
                md={6}
                xs={12}>
                <CinemaCard 
                  cinema={cinema} 
                  onEdit={openEditDialogHandler}
                  onDelete={handleDelete}
                  onView={handleView}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </div>
      <ResponsiveDialog
        id="Edit-cinema"
        open={openEditDialog}
        handleClose={closeEditDialog}>
        <AddCinema
          editCinema={editCinema}
          handleClose={closeEditDialog}
        />
      </ResponsiveDialog>
      <ResponsiveDialog
        id="View-cinema"
        open={Boolean(viewCinema)}
        handleClose={() => setViewCinema(null)}>
        <ViewCinema cinema={viewCinema} />
      </ResponsiveDialog>
      <Dialog
        open={openDeleteDialog}
        onClose={() => { setOpenDeleteDialog(false); setCinemaToDelete(null); }}
        aria-labelledby="delete-dialog-title">
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography variant="body1">Are you sure you want to delete this cinema?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setOpenDeleteDialog(false); setCinemaToDelete(null); }} color="primary">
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

export default withStyles(styles)(CinemaList);
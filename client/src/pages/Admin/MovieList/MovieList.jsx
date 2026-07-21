import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { withStyles } from '@mui/styles';
import { CircularProgress, Grid, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { MovieToolbar, MovieCard } from './components';
import { ResponsiveDialog } from '@/components';
import styles from './styles';
import AddMovie from './components/AddMovie/AddMovie';
import ViewMovie from './components/ViewMovie/ViewMovie';
import { getMovies, onSelectMovie, removeMovie } from '@/store/actions';
import { match } from '@/utils';

const MovieList = ({ classes }) => {
  const dispatch = useDispatch();
  const [search, setSearch] = useState('');
  const [viewMovie, setViewMovie] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [movieToDelete, setMovieToDelete] = useState(null);
  
  const movies = useSelector(state => state.movieState?.movies || []);
  const selectedMovie = useSelector(state => state.movieState?.selectedMovie);

  useEffect(() => {
    if (!movies.length) dispatch(getMovies());
  }, [movies.length, dispatch]);

  const handleEdit = (movie) => {
    dispatch(onSelectMovie(movie));
  };

  const handleDelete = (movieId) => {
    setMovieToDelete(movieId);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    await dispatch(removeMovie(movieToDelete));
    dispatch(getMovies());
    setOpenDeleteDialog(false);
    setMovieToDelete(null);
  };

  const handleView = (movie) => {
    setViewMovie(movie);
  };

  const renderMovies = () => {
    const filteredMovies = match(search, movies, 'title');

    if (!filteredMovies.length) {
      return (
        <div className={classes.progressWrapper}>
          <CircularProgress />
        </div>
      );
    }
    return (
      <Grid container spacing={3}>
        {filteredMovies.map(movie => (
          <Grid
            item
            key={movie._id}
            lg={4}
            md={6}
            xs={12}>
            <MovieCard 
              movie={movie} 
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={handleView}
            />
          </Grid>
        ))}
      </Grid>
    );
  };

  return (
    <div className={classes.root}>
      <MovieToolbar
        search={search}
        onChangeSearch={e => setSearch(e.target.value)}
      />
      <div className={classes.content}>{renderMovies()}</div>
      <ResponsiveDialog
        id="Edit-movie"
        open={Boolean(selectedMovie)}
        handleClose={() => dispatch(onSelectMovie(null))}>
        <AddMovie edit={selectedMovie} />
      </ResponsiveDialog>
      <ResponsiveDialog
        id="View-movie"
        open={Boolean(viewMovie)}
        handleClose={() => setViewMovie(null)}>
        <ViewMovie movie={viewMovie} />
      </ResponsiveDialog>
      <Dialog
        open={openDeleteDialog}
        onClose={() => { setOpenDeleteDialog(false); setMovieToDelete(null); }}
        aria-labelledby="delete-dialog-title">
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography variant="body1">Are you sure you want to delete this movie?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setOpenDeleteDialog(false); setMovieToDelete(null); }} color="primary">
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

export default withStyles(styles)(MovieList);
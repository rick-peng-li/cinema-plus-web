import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { CircularProgress, Typography, Container, Box } from '@mui/material';
import MovieBanner from '@/pages/Public/components/MovieBanner/MovieBanner';
import { getMovie, onSelectMovie } from '@/store/actions';

const MoviePage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const movie = useSelector(state => state.movieState?.selectedMovie);
  
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    const fetchMovie = async () => {
      try {
        await dispatch(getMovie(id));
        setLoading(false);
      } catch (err) {
        setError('Failed to load movie details');
        setLoading(false);
      }
    };
    
    fetchMovie();

    return () => {
      dispatch(onSelectMovie(null));
    };
  }, [id, dispatch]);

  if (loading) {
    return (
      <Container maxWidth="xl">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="xl">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <Typography variant="h4" color="error">
            {error}
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container maxWidth="xl">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <Typography variant="h4">
            Movie not found
          </Typography>
        </Box>
      </Container>
    );
  }

  return <MovieBanner movie={movie} fullDescription height="700px" />;
};

export default MoviePage;
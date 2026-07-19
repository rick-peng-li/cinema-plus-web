import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Chip,
} from '@mui/material'
import { PlayCircle, CalendarToday, Schedule, Star } from '@mui/icons-material'

function MovieLayout({ movie }) {
  const navigate = useNavigate()

  if (!movie) {
    return (
      <Container maxWidth="lg">
        <Box mt={8} textAlign="center">
          <Typography variant="h4">Loading...</Typography>
        </Box>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={4}>
            <img
              src={movie.image}
              alt={movie.title}
              style={{ width: '100%', borderRadius: '8px' }}
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h3" gutterBottom>
              {movie.title}
            </Typography>
            <Chip label={movie.genre} color="primary" sx={{ mr: 2 }} />
            <Chip label={movie.language} color="secondary" />

            <Box mt={4}>
              <Typography variant="h6">Director</Typography>
              <Typography variant="body1">{movie.director}</Typography>
            </Box>

            <Box mt={2}>
              <Typography variant="h6">Cast</Typography>
              {movie.cast.map((actor, index) => (
                <Chip key={index} label={actor} />
              ))}
            </Box>

            <Box mt={2}>
              <Typography variant="h6">Duration</Typography>
              <Typography variant="body1">
                <Schedule sx={{ mr: 1 }} />
                {movie.duration} minutes
              </Typography>
            </Box>

            <Box mt={2}>
              <Typography variant="h6">Release Date</Typography>
              <Typography variant="body1">
                <CalendarToday sx={{ mr: 1 }} />
                {new Date(movie.releaseDate).toLocaleDateString()}
              </Typography>
            </Box>

            <Box mt={4}>
              <Typography variant="h6">Description</Typography>
              <Typography variant="body1">{movie.description}</Typography>
            </Box>

            <Box mt={6}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={() => navigate(`/movie/booking/${movie._id}`)}
              >
                <PlayCircle sx={{ mr: 2 }} />
                Book EventSeats
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  )
}

export default MovieLayout

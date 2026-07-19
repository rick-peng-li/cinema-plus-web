import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material'

function MovieCategoryLayout({ movies, category }) {
  const navigate = useNavigate()

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Typography variant="h4" gutterBottom>
          {category} Movies
        </Typography>
        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid item xs={12} sm={6} md={4} key={movie._id}>
              <Card onClick={() => navigate(`/movie/${movie._id}`)}>
                <CardMedia
                  component="img"
                  height="200"
                  image={movie.image}
                  alt={movie.title}
                />
                <CardContent>
                  <Typography variant="h6">{movie.title}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {movie.genre}
                  </Typography>
                  <Typography variant="body2">
                    Duration: {movie.duration} mins
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  )
}

export default MovieCategoryLayout

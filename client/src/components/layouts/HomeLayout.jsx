import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material'
import { Movie, Menu as MenuIcon } from '@mui/icons-material'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

function HomeLayout({ movies, cinemas, onMovieClick }) {
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState(null)

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  }

  const genres = [...new Set(movies.map((m) => m.genre))]

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Movie sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Cinema Plus
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate('/cinemas')}>
            Cinemas
          </Button>
          <IconButton color="inherit" onClick={handleMenu}>
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
            {genres.map((genre) => (
              <MenuItem
                key={genre}
                onClick={() => {
                  navigate(`/movie/category/${genre}`)
                  handleClose()
                }}
              >
                {genre}
              </MenuItem>
            ))}
          </Menu>
          <Button color="inherit" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button color="inherit" onClick={() => navigate('/register')}>
            Register
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box mt={8}>
          <Typography variant="h4" gutterBottom>
            Now Playing
          </Typography>
          <Slider {...settings}>
            {movies.slice(0, 6).map((movie) => (
              <div key={movie._id}>
                <Card onClick={() => onMovieClick(movie)}>
                  <CardMedia
                    component="img"
                    height="300"
                    image={movie.image}
                    alt={movie.title}
                  />
                  <CardContent>
                    <Typography variant="h6">{movie.title}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {movie.genre}
                    </Typography>
                  </CardContent>
                </Card>
              </div>
            ))}
          </Slider>
        </Box>

        <Box mt={8}>
          <Typography variant="h4" gutterBottom>
            Popular Cinemas
          </Typography>
          <Grid container spacing={3}>
            {cinemas.slice(0, 4).map((cinema) => (
              <Grid item xs={12} sm={6} md={3} key={cinema._id}>
                <Card>
                  <CardMedia
                    component="img"
                    height="150"
                    image={cinema.image}
                    alt={cinema.name}
                  />
                  <CardContent>
                    <Typography variant="h6">{cinema.name}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {cinema.city}
                    </Typography>
                    <Typography variant="body2" color="primary">
                      ${cinema.ticketPrice}/ticket
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box mt={8}>
          <Typography variant="h4" gutterBottom>
            All Movies
          </Typography>
          <Grid container spacing={3}>
            {movies.map((movie) => (
              <Grid item xs={12} sm={6} md={4} key={movie._id}>
                <Card onClick={() => onMovieClick(movie)}>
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
    </div>
  )
}

export default HomeLayout

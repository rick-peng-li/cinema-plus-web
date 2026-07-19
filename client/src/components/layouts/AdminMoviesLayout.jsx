import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from '@mui/material'
import { addMovie, updateMovie, removeMovie } from '@/store/actions'

function AdminMoviesLayout({ movies, selectedMovie, onSelectMovie, onClose }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    language: '',
    genre: '',
    director: '',
    cast: [],
    description: '',
    duration: '',
    releaseDate: '',
    endDate: '',
  })

  const handleOpen = () => {
    if (selectedMovie) {
      setFormData({
        title: selectedMovie.title,
        language: selectedMovie.language,
        genre: selectedMovie.genre,
        director: selectedMovie.director,
        cast: selectedMovie.cast,
        description: selectedMovie.description,
        duration: selectedMovie.duration,
        releaseDate: new Date(selectedMovie.releaseDate).toISOString().split('T')[0],
        endDate: new Date(selectedMovie.endDate).toISOString().split('T')[0],
      })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    onClose()
    setFormData({
      title: '',
      language: '',
      genre: '',
      director: '',
      cast: [],
      description: '',
      duration: '',
      releaseDate: '',
      endDate: '',
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedMovie) {
      dispatch(updateMovie(selectedMovie._id, formData))
    } else {
      dispatch(addMovie(null, formData))
    }
    handleClose()
  }

  const handleDelete = (id) => {
    dispatch(removeMovie(id))
  }

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h4">Manage Movies</Typography>
          </Grid>
          <Grid item>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/admin/dashboard')}
            >
              Back to Dashboard
            </Button>
          </Grid>
        </Grid>

        <Button
          variant="contained"
          color="secondary"
          sx={{ mt: 4 }}
          onClick={handleOpen}
        >
          Add Movie
        </Button>

        <Grid container spacing={3} mt={4}>
          {movies.map((movie) => (
            <Grid item xs={12} sm={6} md={4} key={movie._id}>
              <Card>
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
                  <Box mt={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => onSelectMovie(movie)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      sx={{ ml: 2 }}
                      onClick={() => handleDelete(movie._id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{selectedMovie ? 'Edit Movie' : 'Add Movie'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            name="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Language"
            name="language"
            value={formData.language}
            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Genre"
            name="genre"
            value={formData.genre}
            onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Director"
            name="director"
            value={formData.director}
            onChange={(e) => setFormData({ ...formData, director: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Cast (comma separated)"
            name="cast"
            value={formData.cast.join(', ')}
            onChange={(e) =>
              setFormData({ ...formData, cast: e.target.value.split(', ') })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            fullWidth
            margin="normal"
            multiline
            rows={3}
          />
          <TextField
            label="Duration (minutes)"
            name="duration"
            type="number"
            value={formData.duration}
            onChange={(e) =>
              setFormData({ ...formData, duration: parseInt(e.target.value) })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Release Date"
            name="releaseDate"
            type="date"
            value={formData.releaseDate}
            onChange={(e) =>
              setFormData({ ...formData, releaseDate: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="End Date"
            name="endDate"
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default AdminMoviesLayout

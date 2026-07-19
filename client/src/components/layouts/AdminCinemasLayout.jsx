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
import { createCinemas, updateCinemas, removeCinemas } from '@/store/actions'

function AdminCinemasLayout({ cinemas }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [selectedCinema, setSelectedCinema] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    ticketPrice: '',
    city: '',
    seats: '',
    seatsAvailable: '',
  })

  const handleOpen = (cinema = null) => {
    setSelectedCinema(cinema)
    if (cinema) {
      setFormData({
        name: cinema.name,
        ticketPrice: cinema.ticketPrice,
        city: cinema.city,
        seats: cinema.seats,
        seatsAvailable: cinema.seatsAvailable,
      })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setSelectedCinema(null)
    setFormData({
      name: '',
      ticketPrice: '',
      city: '',
      seats: '',
      seatsAvailable: '',
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedCinema) {
      dispatch(updateCinemas(null, formData, selectedCinema._id))
    } else {
      dispatch(createCinemas(null, formData))
    }
    handleClose()
  }

  const handleDelete = (id) => {
    dispatch(removeCinemas(id))
  }

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h4">Manage Cinemas</Typography>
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
          onClick={() => handleOpen()}
        >
          Add Cinema
        </Button>

        <Grid container spacing={3} mt={4}>
          {cinemas.map((cinema) => (
            <Grid item xs={12} sm={6} md={4} key={cinema._id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={cinema.image}
                  alt={cinema.name}
                />
                <CardContent>
                  <Typography variant="h6">{cinema.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {cinema.city}
                  </Typography>
                  <Typography variant="body2">
                    ${cinema.ticketPrice}/ticket
                  </Typography>
                  <Box mt={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleOpen(cinema)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      sx={{ ml: 2 }}
                      onClick={() => handleDelete(cinema._id)}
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
        <DialogTitle>{selectedCinema ? 'Edit Cinema' : 'Add Cinema'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="EventSeat Price"
            name="ticketPrice"
            type="number"
            value={formData.ticketPrice}
            onChange={(e) =>
              setFormData({ ...formData, ticketPrice: parseFloat(e.target.value) })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="City"
            name="city"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Total Seats"
            name="seats"
            type="number"
            value={formData.seats}
            onChange={(e) =>
              setFormData({ ...formData, seats: parseInt(e.target.value) })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Available Seats"
            name="seatsAvailable"
            type="number"
            value={formData.seatsAvailable}
            onChange={(e) =>
              setFormData({ ...formData, seatsAvailable: parseInt(e.target.value) })
            }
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

export default AdminCinemasLayout

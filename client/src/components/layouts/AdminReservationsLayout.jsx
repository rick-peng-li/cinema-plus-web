import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from '@mui/material'
import { updateReservation, deleteReservation } from '@/store/actions'

function AdminReservationsLayout({ reservations }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [selectedReservation, setSelectedReservation] = useState(null)
  const [formData, setFormData] = useState({
    checkin: false,
  })

  const handleOpen = (reservation) => {
    setSelectedReservation(reservation)
    setFormData({
      checkin: reservation.checkin,
    })
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setSelectedReservation(null)
    setFormData({ checkin: false })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedReservation) {
      dispatch(updateReservation(selectedReservation._id, formData))
    }
    handleClose()
  }

  const handleDelete = (id) => {
    dispatch(deleteReservation(id))
  }

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h4">Manage Reservations</Typography>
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

        <Grid container spacing={3} mt={4}>
          {reservations.map((reservation) => (
            <Grid item xs={12} key={reservation._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    Reservation #{reservation._id.slice(-8)}
                  </Typography>
                  <Typography variant="body2">
                    Username: {reservation.username}
                  </Typography>
                  <Typography variant="body2">
                    Movie ID: {reservation.movieId}
                  </Typography>
                  <Typography variant="body2">
                    Cinema ID: {reservation.cinemaId}
                  </Typography>
                  <Typography variant="body2">
                    Seats: {reservation.seats.join(', ')}
                  </Typography>
                  <Typography variant="body2">
                    Total: ${reservation.total}
                  </Typography>
                  <Typography variant="body2">
                    Checkin: {reservation.checkin ? 'Yes' : 'No'}
                  </Typography>
                  <Box mt={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleOpen(reservation)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      sx={{ ml: 2 }}
                      onClick={() => handleDelete(reservation._id)}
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
        <DialogTitle>Edit Reservation</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Checkin: {selectedReservation?.checkin ? 'Yes' : 'No'}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} color="primary">
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default AdminReservationsLayout

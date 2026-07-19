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
import { createShowtimes, updateShowtimes, deleteShowtimes } from '@/store/actions'

function AdminShowtimesLayout({ showtimes }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [selectedShowtime, setSelectedShowtime] = useState(null)
  const [formData, setFormData] = useState({
    startAt: '',
    startDate: '',
    endDate: '',
    movieId: '',
    cinemaId: '',
  })

  const handleOpen = (showtime = null) => {
    setSelectedShowtime(showtime)
    if (showtime) {
      setFormData({
        startAt: showtime.startAt,
        startDate: new Date(showtime.startDate).toISOString().split('T')[0],
        endDate: new Date(showtime.endDate).toISOString().split('T')[0],
        movieId: showtime.movieId,
        cinemaId: showtime.cinemaId,
      })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setSelectedShowtime(null)
    setFormData({
      startAt: '',
      startDate: '',
      endDate: '',
      movieId: '',
      cinemaId: '',
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedShowtime) {
      dispatch(updateShowtimes(selectedShowtime._id, formData))
    } else {
      dispatch(createShowtimes(formData))
    }
    handleClose()
  }

  const handleDelete = (id) => {
    dispatch(deleteShowtimes(id))
  }

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h4">Manage Showtimes</Typography>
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
          Add Showtime
        </Button>

        <Grid container spacing={3} mt={4}>
          {showtimes.map((showtime) => (
            <Grid item xs={12} key={showtime._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    Time: {showtime.startAt}
                  </Typography>
                  <Typography variant="body2">
                    Movie ID: {showtime.movieId}
                  </Typography>
                  <Typography variant="body2">
                    Cinema ID: {showtime.cinemaId}
                  </Typography>
                  <Typography variant="body2">
                    Start: {new Date(showtime.startDate).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2">
                    End: {new Date(showtime.endDate).toLocaleDateString()}
                  </Typography>
                  <Box mt={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleOpen(showtime)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      sx={{ ml: 2 }}
                      onClick={() => handleDelete(showtime._id)}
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
        <DialogTitle>
          {selectedShowtime ? 'Edit Showtime' : 'Add Showtime'}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Start Time"
            name="startAt"
            value={formData.startAt}
            onChange={(e) => setFormData({ ...formData, startAt: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Start Date"
            name="startDate"
            type="date"
            value={formData.startDate}
            onChange={(e) =>
              setFormData({ ...formData, startDate: e.target.value })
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
          <TextField
            label="Movie ID"
            name="movieId"
            value={formData.movieId}
            onChange={(e) => setFormData({ ...formData, movieId: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Cinema ID"
            name="cinemaId"
            value={formData.cinemaId}
            onChange={(e) => setFormData({ ...formData, cinemaId: e.target.value })}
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

export default AdminShowtimesLayout

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
} from '@mui/material'
import {
  setSelectedCinema,
  setSelectedDate,
  setSelectedTime,
  setSelectedSeats,
  createReservation,
  resetCheckout,
} from '@/store/actions'

function BookingLayout({ movie, cinemas, showtimes }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { selectedCinema, selectedDate, selectedTime, selectedSeats } = useSelector(
    (state) => state.checkoutState
  )
  const user = useSelector((state) => state.authState?.user)
  const [seats, setSeats] = useState([])

  const cinemaShowtimes = showtimes.filter((s) => s.movieId === movie?._id)

  const generateSeats = () => {
    const rows = 5
    const cols = 8
    const newSeats = []
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        newSeats.push({ row: String.fromCharCode(65 + i), col: j + 1 })
      }
    }
    setSeats(newSeats)
  }

  const handleCinemaChange = (event) => {
    dispatch(setSelectedCinema(event.target.value))
  }

  const handleDateChange = (event) => {
    dispatch(setSelectedDate(event.target.value))
  }

  const handleTimeChange = (event) => {
    dispatch(setSelectedTime(event.target.value))
    generateSeats()
  }

  const handleSeatClick = (seat) => {
    dispatch(setSelectedSeats(seat))
  }

  const handleBook = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    const cinema = cinemas.find((c) => c._id === selectedCinema)
    const reservation = {
      date: new Date(selectedDate),
      startAt: selectedTime,
      seats: selectedSeats.map((s) => `${s.row}${s.col}`),
      ticketPrice: cinema?.ticketPrice || 10,
      total: selectedSeats.length * (cinema?.ticketPrice || 10),
      username: user.username,
      phone: user.phone,
      movieId: movie._id,
      cinemaId: selectedCinema,
    }
    const result = await dispatch(createReservation(reservation))
    if (result.status === 'success') {
      dispatch(resetCheckout())
      navigate('/mydashboard')
    }
  }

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
        <Typography variant="h4" gutterBottom>
          Book EventSeats - {movie.title}
        </Typography>

        <Grid container spacing={6}>
          <Grid item xs={12} md={8}>
            <Paper elevation={3}>
              <Box p={4}>
                <Typography variant="h6" gutterBottom>
                  Select Cinema
                </Typography>
                <FormControl fullWidth>
                  <InputLabel>Cinema</InputLabel>
                  <Select
                    value={selectedCinema}
                    label="Cinema"
                    onChange={handleCinemaChange}
                  >
                    <MenuItem value="">Select Cinema</MenuItem>
                    {cinemas.map((cinema) => (
                      <MenuItem key={cinema._id} value={cinema._id}>
                        {cinema.name} - {cinema.city} - ${cinema.ticketPrice}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Typography variant="h6" gutterBottom mt={4}>
                  Select Date
                </Typography>
                <FormControl fullWidth>
                  <InputLabel>Date</InputLabel>
                  <Select
                    value={selectedDate}
                    label="Date"
                    onChange={handleDateChange}
                  >
                    <MenuItem value="">Select Date</MenuItem>
                    {['2024-01-15', '2024-01-16', '2024-01-17'].map((date) => (
                      <MenuItem key={date} value={date}>
                        {date}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Typography variant="h6" gutterBottom mt={4}>
                  Select Time
                </Typography>
                <FormControl fullWidth>
                  <InputLabel>Time</InputLabel>
                  <Select
                    value={selectedTime}
                    label="Time"
                    onChange={handleTimeChange}
                  >
                    <MenuItem value="">Select Time</MenuItem>
                    {cinemaShowtimes.map((showtime) => (
                      <MenuItem key={showtime._id} value={showtime.startAt}>
                        {showtime.startAt}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Paper>

            <Paper elevation={3} mt={4}>
              <Box p={4}>
                <Typography variant="h6" gutterBottom>
                  Select Seats
                </Typography>
                <Grid container spacing={1} maxWidth="md">
                  {seats.map((seat) => {
                    const isSelected = selectedSeats.some(
                      (s) => s.row === seat.row && s.col === seat.col
                    )
                    return (
                      <Grid item key={`${seat.row}-${seat.col}`}>
                        <Card
                          onClick={() => handleSeatClick(seat)}
                          style={{
                            width: '40px',
                            height: '40px',
                            textAlign: 'center',
                            backgroundColor: isSelected ? '#2196f3' : '#f5f5f5',
                            cursor: 'pointer',
                          }}
                        >
                          <Typography
                            style={{ color: isSelected ? 'white' : 'black' }}
                          >
                            {seat.row}{seat.col}
                          </Typography>
                        </Card>
                      </Grid>
                    )
                  })}
                </Grid>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={3}>
              <Box p={4}>
                <Typography variant="h6" gutterBottom>
                  Order Summary
                </Typography>
                <Typography variant="body1">
                  Movie: {movie.title}
                </Typography>
                <Typography variant="body1">
                  Cinema: {cinemas.find((c) => c._id === selectedCinema)?.name}
                </Typography>
                <Typography variant="body1">Date: {selectedDate}</Typography>
                <Typography variant="body1">Time: {selectedTime}</Typography>
                <Typography variant="body1">
                  Seats: {selectedSeats.map((s) => `${s.row}${s.col}`).join(', ')}
                </Typography>
                <Typography variant="body1">
                  Price: ${cinemas.find((c) => c._id === selectedCinema)?.ticketPrice || 10}/ticket
                </Typography>
                <Typography variant="h5" mt={4} color="primary">
                  Total: ${selectedSeats.length * (cinemas.find((c) => c._id === selectedCinema)?.ticketPrice || 10)}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  mt={4}
                  onClick={handleBook}
                  disabled={!selectedCinema || !selectedDate || !selectedTime || selectedSeats.length === 0}
                >
                  Book Now
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  )
}

export default BookingLayout

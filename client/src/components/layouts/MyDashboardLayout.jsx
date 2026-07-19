import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
} from '@mui/material'
import { CalendarToday, Schedule, EventSeat, CheckCircle } from '@mui/icons-material'

function MyDashboardLayout({ reservations }) {
  const navigate = useNavigate()

  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Typography variant="h4" gutterBottom>
          My Reservations
        </Typography>
        <Grid container spacing={3}>
          {reservations.map((reservation) => (
            <Grid item xs={12} key={reservation._id}>
              <Card>
                <CardContent>
                  <Grid container spacing={4}>
                    <Grid item xs={12} sm={4}>
                      <Typography variant="h6">
                        <EventSeat sx={{ mr: 2 }} />
                        Reservation #{reservation._id.slice(-8)}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant="body1">
                        <CalendarToday sx={{ mr: 2 }} />
                        {new Date(reservation.date).toLocaleDateString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant="body1">
                        <Schedule sx={{ mr: 2 }} />
                        {reservation.startAt}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body1">
                        Seats: {reservation.seats.join(', ')}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body1">
                        Total: ${reservation.total}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      {reservation.checkin ? (
                        <CheckCircle sx={{ color: 'green', mr: 1 }} />
                      ) : (
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={() =>
                            navigate(`/checkin/${reservation._id}`)
                          }
                        >
                          Checkin
                        </Button>
                      )}
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  )
}

export default MyDashboardLayout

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
import {
  Movie,
  Theaters,
  People,
  EventSeat,
  AttachMoney,
  BarChart,
} from '@mui/icons-material'

function AdminLayout({ stats, movies, cinemas }) {
  const navigate = useNavigate()

  return (
    <div>
      <Box sx={{ backgroundColor: '#f5f5f5', padding: '16px' }}>
        <Container maxWidth="lg">
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h4">Admin Dashboard</Typography>
            </Grid>
            <Grid item>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/')}
              >
                Go to Site
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Box mt={8}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Movie sx={{ fontSize: 40, color: '#2196f3' }} />
                  <Typography variant="h4">{stats.totalMovies}</Typography>
                  <Typography variant="body1">Movies</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Theaters sx={{ fontSize: 40, color: '#f44336' }} />
                  <Typography variant="h4">{stats.totalCinemas}</Typography>
                  <Typography variant="body1">Cinemas</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <People sx={{ fontSize: 40, color: '#4caf50' }} />
                  <Typography variant="h4">{stats.totalUsers}</Typography>
                  <Typography variant="body1">Users</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <EventSeat sx={{ fontSize: 40, color: '#ff9800' }} />
                  <Typography variant="h4">{stats.totalReservations}</Typography>
                  <Typography variant="body1">Reservations</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        <Box mt={8}>
          <Grid container spacing={6}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Total Profit</Typography>
                  <AttachMoney sx={{ fontSize: 60, color: '#4caf50' }} />
                  <Typography variant="h4">${stats.totalProfit}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Quick Actions</Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/admin/movies')}
                  >
                    Manage Movies
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/admin/cinemas')}
                  >
                    Manage Cinemas
                  </Button>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/admin/users')}
                  >
                    Manage Users
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        <Box mt={8}>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Latest Movies</Typography>
                  {movies.slice(0, 5).map((movie) => (
                    <Typography key={movie._id}>{movie.title}</Typography>
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Cinemas</Typography>
                  {cinemas.slice(0, 5).map((cinema) => (
                    <Typography key={cinema._id}>{cinema.name}</Typography>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </div>
  )
}

export default AdminLayout

import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material'

function CinemasLayout({ cinemas }) {
  return (
    <Container maxWidth="lg">
      <Box mt={8}>
        <Typography variant="h4" gutterBottom>
          All Cinemas
        </Typography>
        <Grid container spacing={3}>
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
                    Total Seats: {cinema.seats}
                  </Typography>
                  <Typography variant="body2">
                    Available: {cinema.seatsAvailable}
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
    </Container>
  )
}

export default CinemasLayout

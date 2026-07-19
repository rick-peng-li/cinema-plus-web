import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { checkinReservation } from '@/store/actions'
import { Container, Typography, Button, Box } from '@mui/material'

function Checkin() {
  const dispatch = useDispatch()
  const { reservationId } = useParams()
  const [checkinStatus, setCheckinStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleCheckin = async () => {
    setLoading(true)
    const result = await dispatch(checkinReservation(reservationId))
    setCheckinStatus(result.status)
    setLoading(false)
  }

  useEffect(() => {
    if (reservationId) {
    }
  }, [reservationId])

  return (
    <Container maxWidth="sm">
      <Box mt={8} textAlign="center">
        <Typography variant="h4" gutterBottom>
          Movie EventSeat Checkin
        </Typography>
        <Typography variant="body1" color="textSecondary" gutterBottom>
          Reservation ID: {reservationId}
        </Typography>
        {checkinStatus === 'success' ? (
          <Typography variant="h5" color="success.main">
            Checkin Successful!
          </Typography>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={handleCheckin}
            disabled={loading}
            size="large"
          >
            {loading ? 'Checking in...' : 'Checkin'}
          </Button>
        )}
      </Box>
    </Container>
  )
}

export default Checkin

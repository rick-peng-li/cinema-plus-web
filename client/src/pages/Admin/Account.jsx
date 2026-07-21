import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadUser } from '@/store/actions'
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Avatar,
} from '@mui/material'

function Account() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.authState?.user)
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
  })

  useEffect(() => {
    dispatch(loadUser())
  }, [dispatch])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        username: user.username || '',
        email: user.email || '',
        phone: user.phone || '',
      })
    }
  }, [user])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  if (!user) {
    return (
      <Container maxWidth="sm">
        <Box mt={8} textAlign="center">
          <Typography variant="h4">Loading...</Typography>
        </Box>
      </Container>
    )
  }

  return (
    <Container maxWidth="sm">
      <Box mt={8}>
        <Paper elevation={3}>
          <Box p={6}>
            <Typography variant="h4" textAlign="center" gutterBottom>
              My Account
            </Typography>
            <Box textAlign="center" mb={4}>
              <Avatar
                alt={user.name}
                src={user.imageurl}
                sx={{ width: 100, height: 100, margin: '0 auto' }}
              />
            </Box>
            <form onSubmit={handleSubmit}>
              <TextField
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                fullWidth
                margin="normal"
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                mt={2}
              >
                Update Profile
              </Button>
            </form>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}

export default Account

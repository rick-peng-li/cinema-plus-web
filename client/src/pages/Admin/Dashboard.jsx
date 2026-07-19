import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getMovies, getCinemas, getUsers, getReservations } from '@/store/actions'
import AdminLayout from '@/components/layouts/AdminLayout'

function Dashboard() {
  const dispatch = useDispatch()
  const { movies, cinemas, users, reservations } = useSelector((state) => ({
    movies: state.movies.movies,
    cinemas: state.cinemas.cinemas,
    users: state.users.users,
    reservations: state.reservations.reservations,
  }))

  useEffect(() => {
    dispatch(getMovies())
    dispatch(getCinemas())
    dispatch(getUsers())
    dispatch(getReservations())
  }, [dispatch])

  const stats = {
    totalMovies: movies.length,
    totalCinemas: cinemas.length,
    totalUsers: users.length,
    totalReservations: reservations.length,
    totalProfit: reservations.reduce((sum, r) => sum + r.total, 0),
  }

  return <AdminLayout stats={stats} movies={movies} cinemas={cinemas} />
}

export default Dashboard

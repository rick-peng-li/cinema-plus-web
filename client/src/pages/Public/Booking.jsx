import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getMovie, getCinemas, getShowtimes } from '@/store/actions'
import BookingLayout from '@/components/layouts/BookingLayout'

function Booking() {
  const dispatch = useDispatch()
  const { id } = useParams()
  const { movie, cinemas, showtimes } = useSelector((state) => ({
    movie: state.movies.movie,
    cinemas: state.cinemas.cinemas,
    showtimes: state.showtimes.showtimes,
  }))

  useEffect(() => {
    dispatch(getMovie(id))
    dispatch(getCinemas())
    dispatch(getShowtimes())
  }, [dispatch, id])

  return <BookingLayout movie={movie} cinemas={cinemas} showtimes={showtimes} />
}

export default Booking

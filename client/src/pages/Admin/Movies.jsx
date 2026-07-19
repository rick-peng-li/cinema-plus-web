import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getMovies, onSelectMovie } from '@/store/actions'
import AdminMoviesLayout from '@/components/layouts/AdminMoviesLayout'

function AdminMovies() {
  const dispatch = useDispatch()
  const { movies, selectedMovie } = useSelector((state) => ({
    movies: state.movies.movies,
    selectedMovie: state.movies.movie,
  }))

  useEffect(() => {
    dispatch(getMovies())
  }, [dispatch])

  const handleSelectMovie = (movie) => {
    dispatch(onSelectMovie(movie))
  }

  const handleClose = () => {
    dispatch(onSelectMovie(null))
  }

  return (
    <AdminMoviesLayout
      movies={movies}
      selectedMovie={selectedMovie}
      onSelectMovie={handleSelectMovie}
      onClose={handleClose}
    />
  )
}

export default AdminMovies

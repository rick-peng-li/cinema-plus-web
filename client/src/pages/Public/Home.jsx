import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getMovies, getCinemas, onSelectMovie } from '@/store/actions'
import HomeLayout from '@/components/layouts/HomeLayout'

function Home() {
  const dispatch = useDispatch()
  const { movies, cinemas } = useSelector((state) => ({
    movies: state.movies.movies,
    cinemas: state.cinemas.cinemas,
  }))

  useEffect(() => {
    dispatch(getMovies())
    dispatch(getCinemas())
  }, [dispatch])

  const handleMovieClick = (movie) => {
    dispatch(onSelectMovie(movie))
  }

  return <HomeLayout movies={movies} cinemas={cinemas} onMovieClick={handleMovieClick} />
}

export default Home

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getMovies } from '@/store/actions'
import MovieCategoryLayout from '@/components/layouts/MovieCategoryLayout'

function MovieCategory() {
  const dispatch = useDispatch()
  const { category } = useParams()
  const movies = useSelector((state) => state.movies.movies)

  useEffect(() => {
    dispatch(getMovies())
  }, [dispatch])

  const filteredMovies = movies.filter((movie) => movie.genre === category)

  return <MovieCategoryLayout movies={filteredMovies} category={category} />
}

export default MovieCategory

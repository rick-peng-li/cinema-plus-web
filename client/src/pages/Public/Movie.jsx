import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getMovie } from '@/store/actions'
import MovieLayout from '@/components/layouts/MovieLayout'

function Movie() {
  const dispatch = useDispatch()
  const { id } = useParams()
  const movie = useSelector((state) => state.movies.movie)

  useEffect(() => {
    dispatch(getMovie(id))
  }, [dispatch, id])

  return <MovieLayout movie={movie} />
}

export default Movie

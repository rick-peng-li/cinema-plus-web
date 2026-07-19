import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getCinemas } from '@/store/actions'
import CinemasLayout from '@/components/layouts/CinemasLayout'

function Cinemas() {
  const dispatch = useDispatch()
  const cinemas = useSelector((state) => state.cinemas.cinemas)

  useEffect(() => {
    dispatch(getCinemas())
  }, [dispatch])

  return <CinemasLayout cinemas={cinemas} />
}

export default Cinemas

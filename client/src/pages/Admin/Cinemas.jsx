import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getCinemas } from '@/store/actions'
import AdminCinemasLayout from '@/components/layouts/AdminCinemasLayout'

function AdminCinemas() {
  const dispatch = useDispatch()
  const cinemas = useSelector((state) => state.cinemas.cinemas)

  useEffect(() => {
    dispatch(getCinemas())
  }, [dispatch])

  return <AdminCinemasLayout cinemas={cinemas} />
}

export default AdminCinemas

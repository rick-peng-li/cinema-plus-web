import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getShowtimes } from '@/store/actions'
import AdminShowtimesLayout from '@/components/layouts/AdminShowtimesLayout'

function AdminShowtimes() {
  const dispatch = useDispatch()
  const showtimes = useSelector((state) => state.showtimes.showtimes)

  useEffect(() => {
    dispatch(getShowtimes())
  }, [dispatch])

  return <AdminShowtimesLayout showtimes={showtimes} />
}

export default AdminShowtimes

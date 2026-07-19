import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getReservations } from '@/store/actions'
import AdminReservationsLayout from '@/components/layouts/AdminReservationsLayout'

function AdminReservations() {
  const dispatch = useDispatch()
  const reservations = useSelector((state) => state.reservations.reservations)

  useEffect(() => {
    dispatch(getReservations())
  }, [dispatch])

  return <AdminReservationsLayout reservations={reservations} />
}

export default AdminReservations

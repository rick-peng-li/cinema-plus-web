import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getReservations } from '@/store/actions'
import MyDashboardLayout from '@/components/layouts/MyDashboardLayout'

function MyDashboard() {
  const dispatch = useDispatch()
  const reservations = useSelector((state) => state.reservations.reservations)

  useEffect(() => {
    dispatch(getReservations())
  }, [dispatch])

  return <MyDashboardLayout reservations={reservations} />
}

export default MyDashboard

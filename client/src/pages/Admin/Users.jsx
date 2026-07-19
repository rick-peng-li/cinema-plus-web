import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getUsers } from '@/store/actions'
import AdminUsersLayout from '@/components/layouts/AdminUsersLayout'

function AdminUsers() {
  const dispatch = useDispatch()
  const users = useSelector((state) => state.users.users)

  useEffect(() => {
    dispatch(getUsers())
  }, [dispatch])

  return <AdminUsersLayout users={users} />
}

export default AdminUsers

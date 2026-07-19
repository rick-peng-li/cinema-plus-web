import { Routes, Route } from 'react-router-dom'

import HomePage from '@/pages/Public/HomePage/HomePage'
import MoviePage from '@/pages/Public/MoviePage/MoviePage'
import BookingPage from '@/pages/Public/BookingPage/BookingPage'
import Checkin from '@/pages/Public/Checkin/Checkin'
import CinemasPage from '@/pages/Public/CinemasPage/CinemasPage'
import CinemaDetailPage from '@/pages/Public/CinemaDetailPage/CinemaDetailPage'
import MovieCategoryPage from '@/pages/Public/MovieCategoryPage/MovieCategoryPage'
import MyDashboard from '@/pages/Public/MyDashboard/MyDashboard'
import Login from '@/pages/Public/Login/Login'
import Register from '@/pages/Public/Register/Register'

import AdminDashboard from '@/pages/Admin/Dashboard/Dashboard'
import AdminMovies from '@/pages/Admin/MovieList/MovieList'
import AdminCinemas from '@/pages/Admin/CinemaList/CinemaList'
import AdminShowtimes from '@/pages/Admin/ShowtimeList/ShowtimeList'
import AdminReservations from '@/pages/Admin/ReservationList/ReservationList'
import AdminUsers from '@/pages/Admin/User/User'
import AdminAccount from '@/pages/Admin/Account/Account'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/movie/:id" element={<MoviePage />} />
      <Route path="/movie/category/:category" element={<MovieCategoryPage />} />
      <Route path="/movie/booking/:id" element={<BookingPage />} />
      <Route path="/checkin/:reservationId" element={<Checkin />} />
      <Route path="/cinemas" element={<CinemasPage />} />
      <Route path="/cinemas/:cinemaId" element={<CinemaDetailPage />} />
      <Route path="/mydashboard" element={<MyDashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/movies" element={<AdminMovies />} />
      <Route path="/admin/cinemas" element={<AdminCinemas />} />
      <Route path="/admin/showtimes" element={<AdminShowtimes />} />
      <Route path="/admin/reservations" element={<AdminReservations />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/account" element={<AdminAccount />} />
    </Routes>
  )
}

export default AppRoutes

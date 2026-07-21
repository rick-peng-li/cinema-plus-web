import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Loading from '@/components/Loading';
import { AdminLayout, PublicLayout } from '@/layouts';

const DashboardPage = lazy(() => import('@/pages/Admin/Dashboard'));
const MovieList = lazy(() => import('@/pages/Admin/MovieList'));
const CinemaList = lazy(() => import('@/pages/Admin/CinemaList'));
const ShowtimeList = lazy(() => import('@/pages/Admin/ShowtimeList'));
const ReservationList = lazy(() => import('@/pages/Admin/ReservationList'));
const User = lazy(() => import('@/pages/Admin/User'));
const Account = lazy(() => import('@/pages/Admin/Account'));

const Register = lazy(() => import('@/pages/Public/Register'));
const Login = lazy(() => import('@/pages/Public/Login'));

const HomePage = lazy(() => import('@/pages/Public/HomePage'));
const MoviePage = lazy(() => import('@/pages/Public/MoviePage'));
const MyDashboard = lazy(() => import('@/pages/Public/MyDashboard'));
const MovieCategoryPage = lazy(() => import('@/pages/Public/MovieCategoryPage'));
const CinemasPage = lazy(() => import('@/pages/Public/CinemasPage'));
const CinemaDetailPage = lazy(() => import('@/pages/Public/CinemaDetailPage'));
const BookingPage = lazy(() => import('@/pages/Public/BookingPage'));
const Checkin = lazy(() => import('@/pages/Public/Checkin'));

const ProtectedRoute = ({ children, layout: Layout }) => {
  const isAuthenticated = useSelector(state => state.authState?.isAuthenticated);
  const loading = useSelector(state => state.authState?.loading);
  const user = useSelector(state => state.authState?.user);
  
  if (loading) {
    return <Loading />;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user && !['admin', 'superadmin'].includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  
  if (Layout) {
    return <Layout>{children}</Layout>;
  }
  
  return children;
};

const WithLayoutRoute = ({ children, layout: Layout, layoutProps }) => {
  if (Layout) {
    return <Layout {...layoutProps}>{children}</Layout>;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/checkin/:reservationId"
            element={
              <WithLayoutRoute layout={PublicLayout}>
                <Checkin />
              </WithLayoutRoute>
            }
          />

          <Route
            path="/"
            element={
              <WithLayoutRoute layout={PublicLayout}>
                <HomePage />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/mydashboard"
            element={
              <WithLayoutRoute layout={PublicLayout}>
                <MyDashboard />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/cinemas"
            element={
              <WithLayoutRoute layout={PublicLayout}>
                <CinemasPage />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/cinemas/:cinemaId"
            element={
              <WithLayoutRoute layout={PublicLayout}>
                <CinemaDetailPage />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/movie/category/:category"
            element={
              <WithLayoutRoute layout={PublicLayout}>
                <MovieCategoryPage />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/movie/:id"
            element={
              <WithLayoutRoute layout={PublicLayout} layoutProps={{ withFooter: false }}>
                <MoviePage />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/movie/booking/:id"
            element={
              <WithLayoutRoute layout={PublicLayout} layoutProps={{ withFooter: false }}>
                <BookingPage />
              </WithLayoutRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <User />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/showtimes"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <ShowtimeList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reservations"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <ReservationList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/cinemas"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <CinemaList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/movies"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <MovieList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/account"
            element={
              <ProtectedRoute layout={AdminLayout}>
                <Account />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={'404 NOT FOUND'} />
        </Routes>
      </Router>
    </Suspense>
  );
};

export default AppRoutes;
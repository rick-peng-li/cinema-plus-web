import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export const ProtectedRoute = ({ children, layout: Layout }) => {
  const isAuthenticated = useSelector(state => state.authState?.isAuthenticated);
  const user = useSelector(state => state.authState?.user);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  if (Layout) {
    return <Layout>{children}</Layout>;
  }
  
  return children;
};

export const WithLayoutRoute = ({ children, layout: Layout, layoutProps }) => {
  if (Layout) {
    return <Layout {...layoutProps}>{children}</Layout>;
  }
  return children;
};

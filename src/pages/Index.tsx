import React from 'react';
import { Navigate } from 'react-router-dom';
import { useRole } from '@/context/RoleContext';
import { useAuth } from '@/context/AuthContext';

const Index: React.FC = () => {
  const { role } = useRole();
  const { isAuthenticated, user } = useAuth();

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to the appropriate dashboard based on user's role
  const dashboardPaths = {
    talent: '/talent',
    client: '/client',
    admin: '/admin',
  };

  const userRole = user?.role || role;
  return <Navigate to={dashboardPaths[userRole]} replace />;
};

export default Index;

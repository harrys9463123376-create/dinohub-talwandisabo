import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingScreen from './LoadingScreen';

export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen message="Verifying access..." />;
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (roles && !roles.includes(user.role)) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h2 className="font-display text-3xl font-bold text-[#d4a44d]">Access Restricted</h2>
        <p className="mt-3 text-sm text-[#7c4d32] dark:text-[#e9dcc8]/75">
          Your account role (<span className="font-semibold capitalize">{user.role}</span>) does not have permission to view this area.
        </p>
      </div>
    );
  }
  return children;
}

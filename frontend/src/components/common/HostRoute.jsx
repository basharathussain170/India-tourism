// frontend/src/components/common/HostRoute.jsx (Complete)
// ============================================
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from './Loader';

const HostRoute = ({ children }) => {
  const { user, loading, isHost } = useAuth();

  if (loading) return <Loader />;
  if (!user) return <Navigate to="/login" />;
  if (!isHost) return <Navigate to="/" />;
  
  return children;
};

export default HostRoute;
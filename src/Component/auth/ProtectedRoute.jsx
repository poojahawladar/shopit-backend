import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom'; // ✅ Correct import
import Loder from '../Loder';

function ProtectedRoute({admin, children }) {
  const { isAuthicated,loading,user } = useSelector((state) => state.auth);

console.log(loading);
  if(loading) return <Loder/>
  if (!isAuthicated) {
    return <Navigate to="/login" replace />; 
  }
  if(admin && user?.role !=='admin')
  {
    return <Navigate to="/" replace />; 
  }

  return children;
}

export default ProtectedRoute;

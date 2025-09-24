import React from 'react';
import RoleProtectedRoute from './RoleProtectedRoute';
import { ROLES } from '../utils/auth';

const AdminProtectedRoute = ({ children }) => {
  return (
    <RoleProtectedRoute allowedRoles={[ROLES.ADMIN]} fallbackPath="/">
      {children}
    </RoleProtectedRoute>
  );
};

export default AdminProtectedRoute;
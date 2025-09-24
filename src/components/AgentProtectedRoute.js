import React from 'react';
import RoleProtectedRoute from './RoleProtectedRoute';
import { ROLES } from '../utils/auth';

const AgentProtectedRoute = ({ children }) => {
  return (
    <RoleProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.AGENT]} fallbackPath="/">
      {children}
    </RoleProtectedRoute>
  );
};

export default AgentProtectedRoute;

import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated, hasAnyRole } from '../utils/auth';

const RoleProtectedRoute = ({ children, allowedRoles, fallbackPath = "/" }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  
  if (!hasAnyRole(...allowedRoles)) {
    return (
      <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <div className="access-denied-message" style={{ padding: '4rem 2rem' }}>
                <div className="mb-4">
                  <span className="icon-lock" style={{ fontSize: '4rem', color: '#dc3545' }}></span>
                </div>
                <h2 className="text-danger mb-3">Access Denied</h2>
                <p className="text-muted mb-4">
                  You don't have permission to access this page. 
                  This page is restricted to {allowedRoles.join(' and ')} roles only.
                </p>
                <div className="d-flex justify-content-center gap-3">
                  <a href={fallbackPath} className="btn btn-primary">
                    Go Home
                  </a>
                  <a href="/login" className="btn btn-outline-secondary">
                    Login with Different Account
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return children;
};

export default RoleProtectedRoute;
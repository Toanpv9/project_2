export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken');
  console.log('Checking authentication, token exists:', !!token);
  
  if (!token) {
    console.log('No token found in localStorage');
    return false;
  }
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    const isValid = payload.exp > currentTime;
    
    console.log('Token payload:', payload);
    console.log('Token expiry:', new Date(payload.exp * 1000));
    console.log('Current time:', new Date(currentTime * 1000));
    console.log('Token is valid:', isValid);
    
    return isValid;
  } catch (error) {
    console.error('Error checking token validity:', error);
    console.log('Invalid token format, removing from storage');
    localStorage.removeItem('authToken');
    return false;
  }
};

export const getAuthToken = () => {
  const token = localStorage.getItem('authToken');
  console.log('Getting auth token:', token ? `${token.substring(0, 20)}...` : 'null');
  return token;
};

export const getUserFromToken = () => {
  const token = getAuthToken();
  if (!token) {
    console.log('No token available for user extraction');
    return null;
  }
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const user = {
      id: payload.id || payload.userId || payload.sub,
      email: payload.email || payload.sub,
      name: payload.name || payload.username,
      roles: payload.roles || []
    };
    console.log('Extracted user from token:', user);
    return user;
  } catch (error) {
    console.error('Error parsing user from token:', error);
    return null;
  }
};

export const getUserRoles = () => {
  const user = getUserFromToken();
  return user ? user.roles || [] : [];
};

export const hasRole = (roleName) => {
  const roles = getUserRoles();
  return roles.includes(roleName);
};

export const hasAnyRole = (...roleNames) => {
  const userRoles = getUserRoles();
  return roleNames.some(role => userRoles.includes(role));
};

export const hasAllRoles = (...roleNames) => {
  const userRoles = getUserRoles();
  return roleNames.every(role => userRoles.includes(role));
};

export const ROLES = {
  ADMIN: 'Admin',
  AGENT: 'Agent',
  SUPPORT: 'Support',
  USER: 'User'
};

export const canAccessAgentFeatures = () => {
  return hasAnyRole(ROLES.ADMIN, ROLES.AGENT);
};

export const canAccessAdminFeatures = () => {
  return hasRole(ROLES.ADMIN);
};

export const logout = () => {
  console.log('Logging out user');
  localStorage.removeItem('authToken');
  window.location.href = '/login';
};

export const debugAuth = () => {
  console.log('=== AUTH DEBUG INFO ===');
  const token = localStorage.getItem('authToken');
  console.log('Token in localStorage:', !!token);
  
  if (token) {
    try {
      const parts = token.split('.');
      console.log('Token parts count:', parts.length);
      
      if (parts.length === 3) {
        const header = JSON.parse(atob(parts[0]));
        const payload = JSON.parse(atob(parts[1]));
        
        console.log('Token header:', header);
        console.log('Token payload:', payload);
        console.log('User roles:', payload.roles);
        console.log('Token issued at:', new Date((payload.iat || 0) * 1000));
        console.log('Token expires at:', new Date((payload.exp || 0) * 1000));
        console.log('Current time:', new Date());
        console.log('Is expired:', (payload.exp || 0) < Date.now() / 1000);
      }
    } catch (error) {
      console.error('Error parsing token for debug:', error);
    }
  }
  
  console.log('Is authenticated:', isAuthenticated());
  console.log('User from token:', getUserFromToken());
  console.log('User roles:', getUserRoles());
  console.log('Can access agent features:', canAccessAgentFeatures());
  console.log('Can access admin features:', canAccessAdminFeatures());
  console.log('=======================');
};
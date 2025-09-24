import { useState, useEffect } from 'react';

const useMyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const token = localStorage.getItem('authToken');
  console.log('=== TOKEN DEBUG ===');
  console.log('Token exists:', !!token);
  console.log('Full token:', token);
  
  if (token) {
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        const payload = JSON.parse(atob(parts[1]));
        console.log('Token payload:', payload);
        console.log('Expires at:', new Date(payload.exp * 1000));
        console.log('Is expired:', payload.exp * 1000 < Date.now());
      }
    } catch (e) {
      console.log('Token is not JWT format');
    }
  }
  console.log('==================');
  
  fetchMyProperties();
}, []);

  const getAuthToken = async () => {
    for (let i = 0; i < 3; i++) {
      const token = localStorage.getItem('authToken');
      console.log(`Attempt ${i + 1}: Getting auth token:`, token ? 'Token found' : 'No token');
      if (token) return token;
      
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    return null;
  };

  const fetchMyProperties = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = await getAuthToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch('http://localhost:8080/api/estates/my-estates', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        mode: 'cors',
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Authentication failed. Please login again.');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('My properties data:', data);
      setProperties(data);
    } catch (err) {
      console.error('Error fetching my properties:', err);
      setError(err.message);
      
      if (err.message.includes('Authentication failed')) {
        localStorage.removeItem('authToken');
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteProperty = async (propertyId) => {
    try {
      const token = await getAuthToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`http://localhost:8080/api/estates/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        mode: 'cors',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setProperties(prevProperties => 
        prevProperties.filter(property => property.id !== propertyId)
      );

      return true;
    } catch (err) {
      console.error('Error deleting property:', err);
      throw err;
    }
  };

  const updateProperty = async (propertyId, updateData) => {
    try {
      const token = await getAuthToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`http://localhost:8080/api/estates/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        mode: 'cors',
        body: JSON.stringify(updateData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const updatedProperty = await response.json();
      
      setProperties(prevProperties =>
        prevProperties.map(property =>
          property.id === propertyId ? updatedProperty : property
        )
      );

      return updatedProperty;
    } catch (err) {
      console.error('Error updating property:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  return {
    properties,
    loading,
    error,
    deleteProperty,
    updateProperty,
    refetch: fetchMyProperties
  };
};

export default useMyProperties;
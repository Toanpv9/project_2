import { useState, useEffect, useCallback } from 'react';
import { getAuthToken } from '../utils/auth';

const useAgentEstates = () => {
  const [estates, setEstates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAgentEstates = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      console.log('Making request to /api/agent/estates with token:', token ? `${token.substring(0, 20)}...` : 'none');

      const response = await fetch('http://localhost:8080/api/agent/estates', { 
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include' 
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        
        if (response.status === 403) {
          throw new Error('Access denied. Agent or Admin role required.');
        }
        if (response.status === 401) {
          throw new Error('Authentication failed. Please login again.');
        }
        throw new Error(`Failed to fetch estates: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Full response data:', data);
      
      const estatesArray = data.estates || data || [];
      console.log('Extracted estates array:', estatesArray);
      
      setEstates(Array.isArray(estatesArray) ? estatesArray : []);
    } catch (err) {
      console.error('Error fetching agent estates:', err);
      setError(err.message);
      setEstates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateEstate = useCallback(async (estateId, updatedData) => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`http://localhost:8080/api/agent/estates/${estateId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      if (response.status === 403) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Access denied');
      }
      throw new Error(`Failed to update estate: ${response.status}`);
    }

    const updatedEstate = await response.json();
    
    setEstates(prevEstates => 
      prevEstates.map(estate => 
        estate.id === estateId ? updatedEstate : estate
      )
    );
    
    return updatedEstate;
  }, []);

  const deleteEstate = useCallback(async (estateId) => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`http://localhost:8080/api/agent/estates/${estateId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      credentials: 'include'
    });

    if (!response.ok) {
      if (response.status === 403) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Access denied');
      }
      throw new Error(`Failed to remove estate: ${response.status}`);
    }

    setEstates(prevEstates => 
      prevEstates.filter(estate => estate.id !== estateId)
    );
  }, []);

  const fetchAgentStats = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch('http://localhost:8080/api/agent/dashboard/stats', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch stats: ${response.status}`);
    }

    return await response.json();
  }, []);

  useEffect(() => {
    fetchAgentEstates();
  }, [fetchAgentEstates]);

  return {
    estates,
    loading,
    error,
    updateEstate,
    deleteEstate,
    refetch: fetchAgentEstates,
    fetchStats: fetchAgentStats
  };
};

export default useAgentEstates;
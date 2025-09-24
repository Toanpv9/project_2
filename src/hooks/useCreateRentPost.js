// src/hooks/useCreateRentPost.js
import { useState } from 'react';
import { getAuthToken } from '../utils/auth';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

const useCreateRentPost = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createRent = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const token = getAuthToken();
      if (!token) throw new Error('Not authenticated');
      const res = await fetch(`${API_BASE}/api/rents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const text = await res.text().catch(()=> '');
        throw new Error(text || `HTTP ${res.status}`);
      }
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('createRent error', err);
      setError(err.message || 'Failed to create rent post');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createRent, loading, error };
};

export default useCreateRentPost;

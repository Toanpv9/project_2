// src/hooks/useRentProperties.js
import { useState, useEffect } from 'react';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

const useRentProperties = () => {
  const [rents, setRents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRents = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_BASE}/api/rents`, {
        headers: { 'Content-Type': 'application/json' },
        mode: 'cors'
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setRents(data || []);
    } catch (err) {
      console.error('fetchRents error', err);
      setError(err.message);
      // fallback: empty or sample data
      setRents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRents();
  }, []);

  return {
    rents,
    loading,
    error,
    refetch: fetchRents,
  };
};

export default useRentProperties;

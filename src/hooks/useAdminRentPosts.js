// src/hooks/useAdminRentPosts.js
import { useState, useEffect } from 'react';
import { getAuthToken } from '../utils/auth';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

const useAdminRentPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAdminPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = getAuthToken();
      if (!token) throw new Error('Not authenticated');
      const res = await fetch(`${API_BASE}/api/admin/rents`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setPosts(data || []);
    } catch (err) {
      console.error('fetchAdminPosts', err);
      setError(err.message);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminPosts();
  }, []);

  const approvePost = async (id) => {
    const token = getAuthToken();
    const res = await fetch(`${API_BASE}/api/admin/rents/${id}/approve`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fetchAdminPosts();
  };

  const rejectPost = async (id) => {
    const token = getAuthToken();
    const res = await fetch(`${API_BASE}/api/admin/rents/${id}/reject`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fetchAdminPosts();
  };

  return { posts, loading, error, refetch: fetchAdminPosts, approvePost, rejectPost };
};

export default useAdminRentPosts;

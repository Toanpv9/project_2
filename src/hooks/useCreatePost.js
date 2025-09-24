import { useState } from 'react';
import { getAuthToken } from '../utils/auth';

const useCreatePost = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

  const createPost = async (estateData) => {
    setLoading(true);
    setError(null);

    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('No authentication token found');
      }

      console.log('Creating post for estate:', estateData);

      const postRequest = {
        estateId: estateData.id,
        title: estateData.title || `Property #${estateData.id}`,
        description: estateData.description || 'No description available',
        price: estateData.price || 0,
        expiredAt: null 
      };

      console.log('Post request data:', postRequest);

      const response = await fetch(`${API_BASE}/api/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(postRequest),
      });

      console.log('Post creation response status:', response.status);

      if (!response.ok) {
        let errorMessage = 'Failed to create post';
        
        try {
          const errorData = await response.json();
          if (errorData.message) {
            errorMessage = errorData.message;
          } else if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch (parseError) {
          console.log('Could not parse error response');
        }

        if (response.status === 401) {
          errorMessage = 'Authentication failed. Please login again.';
        } else if (response.status === 403) {
          errorMessage = 'You do not have permission to create posts.';
        } else if (response.status === 404) {
          errorMessage = 'Estate not found.';
        }

        throw new Error(errorMessage);
      }

      const responseData = await response.json();
      console.log('Post created successfully:', responseData);
      
      return responseData;

    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    createPost,
    loading,
    error
  };
};

export default useCreatePost;
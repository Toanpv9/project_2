import { useState, useEffect } from 'react';

const useProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${API_BASE}/api/posts`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        mode: 'cors',
      });

      if (!response.ok) {
        if (response.status === 403) {
          console.warn('403 Forbidden - API access denied, using sample data');
          throw new Error('API access denied - using sample data');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('API Response data:', data);
      setProperties(data);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError(null);
      
      const sampleProperties = [
        {
          id: 1,
          title: "Modern Apartment in Downtown",
          estateTypeId: 1, 
          price: 450000,
          location: "123 Main Street, Ho Chi Minh City",
          bedrooms: 2,
          bathrooms: 2,
          area: 1200,
          image: "/assets/images/img_1.jpg",
          description: "Beautiful modern apartment with city views"
        },
        {
          id: 2,
          title: "Luxury Family House",
          estateTypeId: 2, 
          price: 850000,
          location: "456 Oak Avenue, Ha Noi",
          bedrooms: 4,
          bathrooms: 3,
          area: 2500,
          image: "/assets/images/img_2.jpg",
          description: "Spacious family home with garden and garage"
        },
        {
          id: 3,
          title: "Cozy Studio Apartment",
          estateTypeId: 3, 
          price: 280000,
          location: "789 Pine Street, Ho Chi Minh City",
          bedrooms: 1,
          bathrooms: 1,
          area: 600,
          image: "/assets/images/img_3.jpg",
          description: "Perfect for young professionals"
        },
        {
          id: 4,
          title: "Commercial Office Space",
          estateTypeId: 4,
          price: 1200000,
          location: "321 Business District, Da Nang",
          bedrooms: 0,
          bathrooms: 2,
          area: 3000,
          image: "/assets/images/img_4.jpg",
          description: "Prime office location in business district"
        },
        {
          id: 5,
          title: "Development Land",
          estateTypeId: 5, 
          price: 650000,
          location: "555 Country Road, Ha Noi",
          bedrooms: 0,
          bathrooms: 0,
          area: 5000,
          image: "/assets/images/img_5.jpg",
          description: "Prime development land with great potential"
        },
        {
          id: 6,
          title: "Traditional Shop House",
          estateTypeId: 6, 
          price: 750000,
          location: "888 Heritage Street, Ho Chi Minh City",
          bedrooms: 3,
          bathrooms: 2,
          area: 1800,
          image: "/assets/images/img_6.jpg",
          description: "Historic shop house with commercial potential"
        },
        {
          id: 7,
          title: "Penthouse Apartment",
          estateTypeId: 1, 
          price: 1200000,
          location: "999 Sky Tower, Da Nang",
          bedrooms: 3,
          bathrooms: 3,
          area: 2000,
          image: "/assets/images/img_7.jpg",
          description: "Luxury penthouse with panoramic ocean views"
        },
        {
          id: 8,
          title: "Suburban Family Home",
          estateTypeId: 2, 
          price: 650000,
          location: "777 Maple Drive, Ha Noi",
          bedrooms: 3,
          bathrooms: 2,
          area: 1800,
          image: "/assets/images/img_8.jpg",
          description: "Perfect family home in quiet neighborhood"
        }
      ];
      
      setProperties(sampleProperties);
    } finally {
      setLoading(false);
    }
  };

  const searchProperties = async (searchParams) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (searchParams.estateTypeId) {
        queryParams.append('estateTypeId', searchParams.estateTypeId);
      }
      if (searchParams.provinceId) {
        queryParams.append('provinceId', searchParams.provinceId);
      }
      if (searchParams.wardId) {
        queryParams.append('wardId', searchParams.wardId);
      }
      if (searchParams.minPrice) {
        queryParams.append('minPrice', searchParams.minPrice);
      }
      if (searchParams.maxPrice) {
        queryParams.append('maxPrice', searchParams.maxPrice);
      }

      const response = await fetch(`${API_BASE}/api/posts/search?${queryParams.toString()}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        mode: 'cors',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Search API Response:', data);
      
      return data.content || data || [];
      
    } catch (err) {
      console.error('Error searching properties:', err);
      return properties;
    }
  };

  const addToFavorites = async (propertyId) => {
    try {
      const response = await fetch(`${API_BASE}/api/favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ propertyId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log('Property added to favorites');
    } catch (err) {
      console.error('Error adding to favorites:', err);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return {
    properties,
    loading,
    error,
    refetch: fetchProperties,
    addToFavorites,
    searchProperties, 
  };
};

export default useProperties;
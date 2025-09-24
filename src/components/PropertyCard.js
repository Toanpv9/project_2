  import React, { useState, useEffect } from 'react';
  import { Link, useNavigate } from 'react-router-dom';
  import { isAuthenticated, getAuthToken } from '../utils/auth';

  const PropertyCard = ({ property, index, onFavoriteClick, isFavorited: initialFavorited = false }) => {
    const [isFavorited, setIsFavorited] = useState(initialFavorited);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

    const formatPrice = (price) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
    };

    const getEstateTypeName = (estateTypeId) => {
      const typeMap = {
        1: 'Apartment',
        2: 'House', 
        3: 'Studio',
        4: 'Office',
        5: 'Land',
        6: 'Shop House'
      };
      return typeMap[estateTypeId] || 'Unknown';
    };

    const handleFavoriteClick = async (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!isAuthenticated()) {
        navigate('/login');
        return;
      }

      setIsLoading(true);

      try {
        const token = getAuthToken();
        
        if (!token) {
          throw new Error('No authentication token found');
        }

        const postId = parseInt(property.id);
        
        if (isNaN(postId)) {
          throw new Error('Invalid property ID');
        }

        console.log('=== FAVORITE API DEBUG ===');
        console.log('Property ID (original):', property.id);
        console.log('Property ID (parsed to int):', postId);
        console.log('Current favorite state:', isFavorited);
        console.log('Token exists:', !!token);
        console.log('API Base URL:', API_BASE);

        const requestData = {
          postId: postId  
        };

        console.log('Request data:', requestData);
        
        let url, method;
        if (isFavorited) {
          url = `${API_BASE}/api/favorites/remove`;
          method = 'POST';
          console.log('Action: REMOVE from favorites');
        } else {
          url = `${API_BASE}/api/favorites`;
          method = 'POST';
          console.log('Action: ADD to favorites');
        }

        console.log('Request URL:', url);
        console.log('Request method:', method);

        const response = await fetch(url, {
          method: method,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(requestData),
        });

        console.log('Response status:', response.status);

        let responseData;
        try {
          const responseText = await response.text();
          console.log('Raw response:', responseText);
          
          if (responseText) {
            responseData = JSON.parse(responseText);
            console.log('Parsed response:', responseData);
          }
        } catch (parseError) {
          console.log('Could not parse response as JSON');
        }

        if (response.ok) {
          const newFavoriteState = !isFavorited;
          setIsFavorited(newFavoriteState);
          console.log(`✅ Success: Property ${newFavoriteState ? 'added to' : 'removed from'} favorites`);
          
          if (onFavoriteClick) {
            onFavoriteClick(property.id);
          }
        } else {
          let errorMessage = `Failed to ${isFavorited ? 'remove from' : 'add to'} favorites`;
          
          if (responseData) {
            if (responseData.error) {
              errorMessage = responseData.error;
            } else if (responseData.message) {
              errorMessage = responseData.message;
            }
          }
          
          console.log('❌ API Error:');
          console.log('- Status:', response.status);
          console.log('- Error:', errorMessage);
          console.log('- Response data:', responseData);
          
          if (response.status === 400) {
            if (responseData?.error === 'Already favorited') {
              setIsFavorited(true);
              console.log('Updated UI: Property is already favorited');
              return;
            } else if (responseData?.error === 'Not in favorites') {
              setIsFavorited(false);
              console.log('Updated UI: Property is not in favorites');
              return;
            } else if (responseData?.error === 'Post not found') {
              throw new Error('This property no longer exists');
            }
          } else if (response.status === 401) {
            console.log('Authentication failed - redirecting to login');
            navigate('/login');
            return;
          }
          
          throw new Error(errorMessage);
        }

        console.log('=========================');
      } catch (error) {
        console.error('❌ Error handling favorite:', error);
        
        alert(`Error: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    useEffect(() => {
      const checkFavoriteStatus = async () => {
        if (!isAuthenticated() || initialFavorited) return;

        try {
          const token = getAuthToken();
          if (!token) return;

          const postId = parseInt(property.id);
          if (isNaN(postId)) return;

          console.log(`Checking favorite status for property ${postId}`);
          
          const response = await fetch(`${API_BASE}/api/favorites/check/${postId}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });

          if (response.ok) {
            const data = await response.json();
            console.log(`Property ${postId} favorite status:`, data.isFavorited);
            setIsFavorited(data.isFavorited);
          } else {
            console.error('Failed to check favorite status:', response.status);
          }
        } catch (error) {
          console.error('Error checking favorite status:', error);
        }
      };

      checkFavoriteStatus();
    }, [property.id, initialFavorited]);

    return (
      <div 
        className="col-lg-4 col-md-6"
        data-aos="fade-up"
        data-aos-delay={0}
        style={{ marginBottom: '4rem' }}
      >
        <div 
          className="property-item"
          style={{ 
            height: '680px',
            marginBottom: '0',
            boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
            borderRadius: '10px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Link to={`/property/${property.id}`} className="img" style={{ height: '450px', overflow: 'hidden', display: 'block', position: 'relative' }}>
            <img 
              src={property.imageUrl || property.image} 
              alt={property.title} 
              className="img-fluid" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div className="property-type-badge">
              {property.type || getEstateTypeName(property.estateTypeId)}
            </div>
            {isFavorited && (
              <div 
                style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  backgroundColor: 'rgba(220, 38, 38, 0.9)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '35px',
                  height: '35px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}
              >
                ❤️
              </div>
            )}
          </Link>
          <div className="property-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
            <div className="price mb-3" style={{ fontSize: '1.4rem', fontWeight: '700', color: '#007bff' }}>
              <span>{property.price && property.price > 0 ? formatPrice(property.price) : 'Price on request'}</span>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 className="property-title mb-2">
                <Link to={`/property/${property.id}`}>
                  {property.title || `Post #${property.id}`}
                </Link>
              </h3>
              <span className="d-block mb-2 text-black-50 property-location">
                {property.location || property.address || 'Location not specified'}
              </span>
              <p className="property-description text-black-50 mb-3" style={{ flex: 1 }}>
                {property.description || 'No description available'}
              </p>
              <div className="specs d-flex mb-4">
                {property.bedrooms > 0 && (
                  <span className="d-block d-flex align-items-center me-3">
                    <span className="icon-bed me-2"></span>
                    <span className="caption">{property.bedrooms} beds</span>
                  </span>
                )}
                {property.bathrooms > 0 && (
                  <span className="d-block d-flex align-items-center me-3">
                    <span className="icon-bath me-2"></span>
                    <span className="caption">{property.bathrooms} baths</span>
                  </span>
                )}
                <span className="d-block d-flex align-items-center">
                  <span className="icon-area me-2"></span>
                  <span className="caption">{property.area} sq ft</span>
                </span>
              </div>
              <div className="d-flex gap-2 mt-auto">
                <Link 
                  to={`/property/${property.id}`} 
                  className="btn btn-primary py-2 px-3 flex-fill"
                >
                  View Details
                </Link>
                <button 
                  className={`btn py-2 px-3 ${isFavorited ? 'btn-danger' : 'btn-outline-primary'}`}
                  onClick={handleFavoriteClick}
                  disabled={isLoading}
                  title={
                    !isAuthenticated() 
                      ? "Login to save favorites" 
                      : isFavorited 
                        ? "Remove from favorites" 
                        : "Add to favorites"
                  }
                  style={{ 
                    minWidth: '50px',
                    transition: 'all 0.3s ease',
                    transform: isLoading ? 'scale(0.95)' : 'scale(1)',
                    opacity: isLoading ? 0.7 : 1
                  }}
                >
                  {isLoading ? (
                    <span style={{ fontSize: '14px' }}>⏳</span>
                  ) : isFavorited ? (
                    <span style={{ fontSize: '16px' }}>❤️</span>
                  ) : (
                    <span className="icon-heart"></span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default PropertyCard;
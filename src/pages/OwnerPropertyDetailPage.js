import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const OwnerPropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPropertyDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const token = localStorage.getItem('authToken');
        const response = await fetch(`/api/estates/${id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setProperty(data);
      } catch (err) {
        console.error('Error fetching property detail:', err);
        setError('Failed to load property details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPropertyDetail();
    }
  }, [id]);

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

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleEdit = () => {
    navigate(`/edit-property/${id}`);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`/api/estates/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        alert('Property deleted successfully.');
        navigate('/my-properties');
      } catch (error) {
        alert('Failed to delete property. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 text-center">
              <div className="loading-spinner">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading your property details...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !property) {
    return (
      <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 text-center">
              <div className="error-message">
                <h3 className="text-danger mb-3">Error Loading Property</h3>
                <p className="text-muted">{error}</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/my-properties')}
                >
                  Back to My Properties
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const imageUrl = property?.imageUrl || 'https://via.placeholder.com/800x500/f8f9fa/6c757d?text=No+Image+Available';

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row mb-4">
          <div className="col-lg-6">
            <button 
              className="btn btn-outline-primary mb-3"
              onClick={() => navigate('/my-properties')}
              style={{ borderRadius: '8px' }}
            >
              ← Back to My Properties
            </button>
          </div>
          <div className="col-lg-6 text-lg-end">
            <div className="property-status-badge mb-3">
              <span 
                className="badge"
                style={{
                  backgroundColor: '#28a745',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}
              >
                Active Listing
              </span>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8 mb-5">
            <div 
              className="owner-property-image-container"
              style={{
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e9ecef'
              }}
            >
              <img 
                src={imageUrl}
                alt={property?.title || `Property #${property?.id}`}
                style={{ 
                  width: '100%', 
                  height: '500px', 
                  objectFit: 'cover'
                }}
              />
            </div>
          </div>

          <div className="col-lg-4 mb-5">
            <div 
              className="owner-info-panel"
              style={{
                backgroundColor: '#fff',
                borderRadius: '15px',
                padding: '30px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e9ecef',
                height: 'fit-content'
              }}
            >
              <div className="mb-4">
                <span 
                  className="property-type-badge"
                  style={{
                    backgroundColor: '#007bff',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: '500'
                  }}
                >
                  {getEstateTypeName(property?.estateTypeId)}
                </span>
              </div>

              <div className="mb-4">
                <h2 style={{ 
                  color: '#2c3e50', 
                  fontWeight: '600',
                  marginBottom: '10px',
                  fontSize: '1.5rem',
                  lineHeight: '1.3'
                }}>
                  {property?.title || `Property #${property?.id}`}
                </h2>
                <div style={{ 
                  color: '#6c757d', 
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <span className="icon-location me-2"></span>
                  {property?.location || property?.address || 'Location not specified'}
                </div>
              </div>

              <div className="mb-4">
                <div 
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
                    gap: '15px',
                    padding: '20px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '10px',
                    border: '1px solid #e9ecef'
                  }}
                >
                  {property?.area && (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: '#007bff', fontWeight: '600', fontSize: '1.2rem' }}>
                        {property.area}
                      </div>
                      <div style={{ color: '#6c757d', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                        Sq Ft
                      </div>
                    </div>
                  )}
                  {property?.bedrooms > 0 && (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: '#007bff', fontWeight: '600', fontSize: '1.2rem' }}>
                        {property.bedrooms}
                      </div>
                      <div style={{ color: '#6c757d', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                        Beds
                      </div>
                    </div>
                  )}
                  {property?.bathrooms > 0 && (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: '#007bff', fontWeight: '600', fontSize: '1.2rem' }}>
                        {property.bathrooms}
                      </div>
                      <div style={{ color: '#6c757d', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                        Baths
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <h5 style={{ color: '#495057', marginBottom: '15px' }}>Listing Information</h5>
                <div style={{ fontSize: '0.9rem', color: '#6c757d', lineHeight: '1.6' }}>
                  <div className="mb-2">
                    <span className="icon-calendar me-2"></span>
                    <strong>Listed:</strong> {formatDate(property?.createdAt)}
                  </div>
                  <div className="mb-2">
                    <span className="icon-eye me-2"></span>
                    <strong>Status:</strong> Active
                  </div>
                  <div>
                    <span className="icon-tag me-2"></span>
                    <strong>Property ID:</strong> #{property?.id}
                  </div>
                </div>
              </div>

              <div className="owner-actions">
                <h5 style={{ color: '#495057', marginBottom: '15px' }}>Manage Property</h5>
                <div className="d-grid gap-3">
                  <button 
                    className="btn btn-primary"
                    onClick={handleEdit}
                    style={{ borderRadius: '8px', padding: '12px' }}
                  >
                    <span className="icon-edit me-2"></span>
                    Edit Property
                  </button>
                  <button className="btn btn-outline-secondary" style={{ borderRadius: '8px', padding: '12px' }}>
                    <span className="icon-chart me-2"></span>
                    View Analytics
                  </button>
                  <button className="btn btn-outline-warning" style={{ borderRadius: '8px', padding: '12px' }}>
                    <span className="icon-pause me-2"></span>
                    Pause Listing
                  </button>
                  <button 
                    className="btn btn-outline-danger"
                    onClick={handleDelete}
                    style={{ borderRadius: '8px', padding: '12px' }}
                  >
                    <span className="icon-trash me-2"></span>
                    Delete Property
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-12">
            <div 
              className="description-section"
              style={{
                backgroundColor: '#fff',
                borderRadius: '15px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                border: '1px solid #e9ecef'
              }}
            >
              <h4 style={{ color: '#2c3e50', marginBottom: '20px' }}>Property Description</h4>
              <p style={{ color: '#6c757d', lineHeight: '1.7', fontSize: '1rem' }}>
                {property?.description || 'No description available for this property.'}
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 mb-4">
            <div 
              className="features-section"
              style={{
                backgroundColor: '#fff',
                borderRadius: '15px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                border: '1px solid #e9ecef'
              }}
            >
              <h4 style={{ color: '#2c3e50', marginBottom: '25px' }}>Property Features</h4>
              <div className="row">
                {property?.features && property.features.length > 0 ? (
                  property.features.map((feature) => (
                    <div key={feature.id} className="col-12 mb-3">
                      <div 
                        className="feature-item"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '12px 16px',
                          backgroundColor: '#f8f9fa',
                          borderRadius: '8px',
                          border: '1px solid #e9ecef'
                        }}
                      >
                        <span className="icon-check me-3" style={{ color: '#28a745', fontSize: '1.1rem' }}></span>
                        <span style={{ color: '#495057', marginRight: 'auto' }}>{feature.name}:</span>
                        <strong style={{ color: '#007bff', fontSize: '1.1rem' }}>
                          {feature.value}
                        </strong>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-12">
                    <p style={{ color: '#6c757d', fontStyle: 'italic' }}>No features specified</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-6 mb-4">
            <div 
              className="amenities-section"
              style={{
                backgroundColor: '#fff',
                borderRadius: '15px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                border: '1px solid #e9ecef'
              }}
            >
              <h4 style={{ color: '#2c3e50', marginBottom: '25px' }}>Amenities</h4>
              <div className="row">
                {property?.amenities && property.amenities.length > 0 ? (
                  property.amenities.map((amenity) => (
                    <div key={amenity.id} className="col-12 mb-3">
                      <div 
                        className="amenity-item"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '12px 16px',
                          backgroundColor: '#f8f9fa',
                          borderRadius: '8px',
                          border: '1px solid #e9ecef'
                        }}
                      >
                        <span className="icon-star me-3" style={{ color: '#ffc107', fontSize: '1.1rem' }}></span>
                        <span style={{ color: '#495057' }}>{amenity.name}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-12">
                    <p style={{ color: '#6c757d', fontStyle: 'italic' }}>No amenities specified</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerPropertyDetailPage;
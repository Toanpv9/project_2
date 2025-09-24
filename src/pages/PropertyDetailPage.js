  import React, { useState, useEffect } from 'react';
  import { useParams, useNavigate } from 'react-router-dom';
  import './PropertyDetailPage.css';

  const PropertyDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    useEffect(() => {
      const fetchPropertyDetail = async () => {
        try {
          setLoading(true);
          setError(null);
          
          const response = await fetch(`http://localhost:8080/api/posts/${id}/detail`, {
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
          setProperty(data);
        } catch (err) {
          console.error('Error fetching property detail:', err);
          setError('Failed to load property details');
          
          const sampleProperty = {
            id: parseInt(id),
            title: "Luxury Modern Apartment with City Views",
            description: "Experience urban living at its finest in this stunning modern apartment. Located in the heart of the city, this property offers breathtaking panoramic views, premium finishes, and access to world-class amenities. The open-plan design maximizes natural light and creates a seamless flow between living spaces, perfect for both relaxation and entertainment.",
            price: 850000,
            estateId: 1,
            estateTypeId: 1,
            estateTypeName: "Apartment",
            addressId: 5,
            address: "123 Luxury Tower, District 1, Ho Chi Minh City",
            area: 120.5,
            imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            images: [
              "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            amenities: [
              {"id": 1, "name": "Swimming Pool", "icon": "🏊‍♂️"},
              {"id": 2, "name": "Fitness Center", "icon": "🏋️‍♂️"},
              {"id": 3, "name": "Parking", "icon": "🚗"},
              {"id": 4, "name": "Security 24/7", "icon": "🛡️"},
              {"id": 5, "name": "Elevator", "icon": "🛗"},
              {"id": 6, "name": "Air Conditioning", "icon": "❄️"}
            ],
            features: [
              {"id": 1, "name": "Bedrooms", "value": "3"},
              {"id": 2, "name": "Bathrooms", "value": "2"},
              {"id": 3, "name": "Floor", "value": "15th"},
              {"id": 4, "name": "Built Year", "value": "2022"},
              {"id": 5, "name": "Balcony", "value": "2"},
              {"id": 6, "name": "Direction", "value": "South"}
            ],
            agentName: "John Smith",
            agentPhone: "+1 (555) 123-4567",
            agentEmail: "john.smith@realestate.com",
            agentImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
          };
          setProperty(sampleProperty);
        } finally {
          setLoading(false);
        }
      };

      if (id) {
        fetchPropertyDetail();
      }
    }, [id]);

    const formatPrice = (price) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
    };

    const formatPriceShort = (price) => {
      if (price >= 1000000) {
        return `${(price / 1000000).toFixed(1)}M`;
      } else if (price >= 1000) {
        return `${(price / 1000).toFixed(0)}K`;
      }
      return `${price.toLocaleString('en-US')}`;
    };

    if (loading) {
      return (
        <div className="property-detail-container">
          <div className="loading-container">
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
            <p>Loading property details...</p>
          </div>
        </div>
      );
    }

    if (error && !property) {
      return (
        <div className="property-detail-container">
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h3>Unable to load property</h3>
            <p>{error}</p>
            <button 
              className="btn-primary"
              onClick={() => navigate('/buy-property')}
            >
              Back to Properties
            </button>
          </div>
        </div>
      );
    }

    const images = property.images || [property.imageUrl];

    return (
      <div className="property-detail-container">
        <div className="breadcrumb">
          <div className="container">
            <button 
              className="back-btn"
              onClick={() => navigate('/buy-property')}
            >
              <span className="back-icon">←</span>
              Back to Properties
            </button>
          </div>
        </div>

        <div className="image-gallery-section">
          <div className="container">
            <div className="image-gallery">
              <div className="main-image">
                <img 
                  src={images[activeImageIndex]} 
                  alt={property.title}
                />
                <div className="image-overlay">
                  <div className="property-badge">{property.estateTypeName}</div>
                  <div className="image-counter">
                    {activeImageIndex + 1} / {images.length}
                  </div>
                </div>
              </div>
              {images.length > 1 && (
                <div className="thumbnail-gallery">
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${index === activeImageIndex ? 'active' : ''}`}
                      onClick={() => setActiveImageIndex(index)}
                    >
                      <img src={image} alt={`View ${index + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="property-info-section">
          <div className="container">
            <div className="property-info-grid">
              <div className="property-main-info">
                <div className="property-header">
                  <h1 className="property-title">{property.title}</h1>
                  <div className="property-location">
                    <span className="location-icon">📍</span>
                    {property.address}
                  </div>
                  <div className="property-price">
                    <span className="price-main">{formatPriceShort(property.price)}</span>
                    <span className="price-per-sqm">
                      ~${Math.round(property.price / property.area).toLocaleString('en-US')} per sq ft
                    </span>
                  </div>
                </div>

                <div className="property-features-grid">
                  {property.features && property.features.map((feature) => (
                    <div key={feature.id} className="feature-item">
                      <div className="feature-value">{feature.value}</div>
                      <div className="feature-name">{feature.name}</div>
                    </div>
                  ))}
                </div>

                <div className="property-description">
                  <h3>Description</h3>
                  <p>{property.description}</p>
                </div>

                <div className="property-amenities">
                  <h3>Amenities</h3>
                  <div className="amenities-grid">
                    {property.amenities.map((amenity) => (
                      <div key={amenity.id} className="amenity-item">
                        <span className="amenity-icon">{amenity.icon}</span>
                        <span className="amenity-name">{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="property-sidebar">
                <div className="agent-card">
                  <div className="agent-header">
                    <img 
                      src={property.agentImage} 
                      alt={property.agentName}
                      className="agent-avatar"
                    />
                    <div className="agent-info">
                      <h4 className="agent-name">{property.agentName}</h4>
                      <p className="agent-title">Real Estate Agent</p>
                    </div>
                  </div>
                  
                  <div className="agent-actions">
                    <button className="btn-primary btn-call">
                      <span className="btn-icon">📞</span>
                      Call Now
                    </button>
                    <button className="btn-secondary btn-message">
                      <span className="btn-icon">💬</span>
                      Message
                    </button>
                    <button className="btn-secondary btn-email">
                      <span className="btn-icon">✉️</span>
                      Email
                    </button>
                  </div>
                </div>

                <div className="quick-info-card">
                  <h4>Property Details</h4>
                  <div className="quick-info-item">
                    <span className="info-label">Area:</span>
                    <span className="info-value">{property.area} sq ft</span>
                  </div>
                  <div className="quick-info-item">
                    <span className="info-label">Property Type:</span>
                    <span className="info-value">{property.estateTypeName}</span>
                  </div>
                  <div className="quick-info-item">
                    <span className="info-label">Property ID:</span>
                    <span className="info-value">BDS{property.id.toString().padStart(6, '0')}</span>
                  </div>
                </div>

                <div className="action-buttons">
                  <button className="btn-favorite">
                    <span className="btn-icon">❤️</span>
                    Save
                  </button>
                  <button className="btn-share">
                    <span className="btn-icon">📤</span>
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default PropertyDetailPage;
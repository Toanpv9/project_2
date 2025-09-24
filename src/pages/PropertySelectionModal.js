import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, MapPin, Calendar } from 'lucide-react';

const PropertySelectionModal = ({ isOpen, onClose, selectedAgent, onAssignAgent }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;

  useEffect(() => {
    if (isOpen) {
      fetchUserProperties();
    }
  }, [isOpen]);

  const fetchUserProperties = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/estates/my-unassigned-estates', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProperties(data);
        console.log('Fetched unassigned properties:', data.length);
      } else {
        console.error('Failed to fetch properties');
        setProperties([]);
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
      setProperties([]);
    } finally {
      setLoading(false);
    }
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

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handlePropertySelect = async (property) => {
    if (window.confirm(`Assign ${selectedAgent.name} to "${property.title || `Property #${property.id}`}"?`)) {
      try {
        await onAssignAgent(property.id, selectedAgent.id);
        alert(`${selectedAgent.name} has been assigned to your property!`);
        fetchUserProperties();
      } catch (error) {
        alert('Failed to assign agent. Please try again.');
      }
    }
  };

  const totalPages = Math.ceil(properties.length / propertiesPerPage);
  const startIndex = (currentPage - 1) * propertiesPerPage;
  const endIndex = startIndex + propertiesPerPage;
  const currentProperties = properties.slice(startIndex, endIndex);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setCurrentPage(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-container" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="header-content">
              <h2 className="modal-title">Select Property</h2>
              <p className="modal-subtitle">
                Choose an unassigned property to assign <strong>{selectedAgent?.name}</strong> as your agent
              </p>
            </div>
            <button className="close-button" onClick={onClose}>
              <X size={24} />
            </button>
          </div>

          <div className="modal-content">
            {loading ? (
              <div className="loading-container">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="loading-text">Loading your unassigned properties...</p>
              </div>
            ) : properties.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏠</div>
                <h3 className="empty-title">No Unassigned Properties Found</h3>
                <p className="empty-description">
                  All your properties already have agents assigned, or you haven't listed any properties yet.
                </p>
              </div>
            ) : (
              <>
                <div className="properties-grid">
                  {currentProperties.map((property) => (
                    <div
                      key={property.id}
                      className="property-card"
                      onClick={() => handlePropertySelect(property)}
                    >
                      <div className="property-image-container">
                        <img
                          src={property.imageUrl || property.image || 'https://via.placeholder.com/400x250/f8f9fa/6c757d?text=No+Image'}
                          alt={property.title || `Property #${property.id}`}
                          className="property-image"
                        />
                        <div className="property-type-badge">
                          {getEstateTypeName(property.estateTypeId)}
                        </div>
                        <div className="property-status-badge">
                          No Agent
                        </div>
                      </div>

                      <div className="property-info">
                        <h3 className="property-title">
                          {property.title || `Property #${property.id}`}
                        </h3>
                        
                        <div className="property-location">
                          <MapPin size={14} className="location-icon" />
                          <span className="location-text">
                            {property.location || property.address || 'Location not specified'}
                          </span>
                        </div>

                        {(property.area || property.bedrooms > 0 || property.bathrooms > 0) && (
                          <div className="property-details">
                            {property.area && (
                              <div className="detail-item">
                                <div className="detail-value">{property.area}</div>
                                <div className="detail-label">Sq Ft</div>
                              </div>
                            )}
                            {property.bedrooms > 0 && (
                              <div className="detail-item">
                                <div className="detail-value">{property.bedrooms}</div>
                                <div className="detail-label">Beds</div>
                              </div>
                            )}
                            {property.bathrooms > 0 && (
                              <div className="detail-item">
                                <div className="detail-value">{property.bathrooms}</div>
                                <div className="detail-label">Baths</div>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="property-date">
                          <Calendar size={12} className="date-icon" />
                          Listed: {formatDate(property.createdAt)}
                        </div>
                      </div>

                      <div className="property-hover-overlay">
                        <div className="select-button">
                          <span>Assign Agent</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="pagination-container">
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className="pagination-button"
                    >
                      <ChevronLeft size={16} />
                      Previous
                    </button>

                    <div className="pagination-info">
                      <span>Page {currentPage} of {totalPages}</span>
                    </div>

                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className="pagination-button"
                    >
                      Next
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}

                <div className="properties-count">
                  Showing {startIndex + 1}-{Math.min(endIndex, properties.length)} of {properties.length} unassigned properties
                </div>
              </>
            )}
          </div>

          <div className="modal-footer">
            <button onClick={onClose} className="cancel-button">
              Cancel
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1050;
          padding: 1rem;
          backdrop-filter: blur(4px);
        }

        .modal-container {
          background: white;
          border-radius: 15px;
          width: 100%;
          max-width: 1200px;
          max-height: 90vh;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
          display: flex;
          flex-direction: column;
          animation: modalSlideIn 0.3s ease-out;
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translateY(-30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2rem;
          border-bottom: 1px solid #e9ecef;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        }

        .header-content {
          flex: 1;
        }

        .modal-title {
          font-size: 1.75rem;
          font-weight: 600;
          color: #2c3e50;
          margin: 0 0 0.5rem 0;
        }

        .modal-subtitle {
          color: #6c757d;
          margin: 0;
          font-size: 1rem;
        }

        .close-button {
          background: none;
          border: none;
          padding: 0.5rem;
          border-radius: 50%;
          color: #6c757d;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-button:hover {
          background-color: #f8f9fa;
          color: #495057;
          transform: scale(1.1);
        }

        .modal-content {
          flex: 1;
          padding: 2rem;
          overflow-y: auto;
        }

        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
        }

        .loading-text {
          margin-top: 1rem;
          color: #6c757d;
          font-size: 1rem;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .empty-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .empty-description {
          color: #6c757d;
          font-size: 1rem;
        }

        .properties-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .property-card {
          background: white;
          border: 1px solid #e9ecef;
          border-radius: 10px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .property-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border-color: #007bff;
        }

        .property-image-container {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .property-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .property-card:hover .property-image {
          transform: scale(1.05);
        }

        .property-type-badge {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          background: #007bff;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .property-status-badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: #ffc107;
          color: #212529;
          padding: 0.25rem 0.75rem;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .property-info {
          padding: 1.5rem;
        }

        .property-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.75rem;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .property-location {
          display: flex;
          align-items: center;
          color: #6c757d;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }

        .location-icon {
          margin-right: 0.5rem;
          flex-shrink: 0;
        }

        .location-text {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .property-details {
          display: flex;
          justify-content: space-between;
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .detail-item {
          text-align: center;
          flex: 1;
        }

        .detail-value {
          font-weight: 600;
          color: #007bff;
          font-size: 1.1rem;
        }

        .detail-label {
          font-size: 0.75rem;
          color: #6c757d;
          text-transform: uppercase;
          margin-top: 0.25rem;
        }

        .property-date {
          display: flex;
          align-items: center;
          color: #6c757d;
          font-size: 0.8rem;
        }

        .date-icon {
          margin-right: 0.5rem;
        }

        .property-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 123, 255, 0.9);
          opacity: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.3s ease;
        }

        .property-card:hover .property-hover-overlay {
          opacity: 1;
        }

        .select-button {
          background: white;
          color: #007bff;
          padding: 0.75rem 1.5rem;
          border-radius: 25px;
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transform: translateY(10px);
          transition: transform 0.3s ease;
        }

        .property-card:hover .select-button {
          transform: translateY(0);
        }

        .pagination-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .pagination-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: #f8f9fa;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          color: #495057;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .pagination-button:hover:not(:disabled) {
          background: #007bff;
          color: white;
          border-color: #007bff;
          transform: translateY(-2px);
        }

        .pagination-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .pagination-info {
          color: #6c757d;
          font-size: 0.9rem;
        }

        .properties-count {
          text-align: center;
          color: #6c757d;
          font-size: 0.9rem;
        }

        .modal-footer {
          padding: 1.5rem 2rem;
          border-top: 1px solid #e9ecef;
          background: #f8f9fa;
          display: flex;
          justify-content: flex-end;
        }

        .cancel-button {
          padding: 0.75rem 1.5rem;
          background: transparent;
          border: 1px solid #6c757d;
          color: #6c757d;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cancel-button:hover {
          background: #6c757d;
          color: white;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .modal-container {
            margin: 0.5rem;
            max-height: 95vh;
          }

          .modal-header {
            padding: 1.5rem;
          }

          .modal-content {
            padding: 1.5rem;
          }

          .modal-title {
            font-size: 1.5rem;
          }

          .properties-grid {
            grid-template-columns: 1fr;
          }

          .pagination-container {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </>
  );
};

export default PropertySelectionModal;
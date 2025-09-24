import React from 'react';
import { Link } from 'react-router-dom';
import useCreatePost from '../hooks/useCreatePost';

const ManagePropertyCard = ({ 
  property, 
  index, 
  onEdit, 
  onDelete,
  showPostButton = false  
}) => {
  const { createPost, loading: postLoading, error: postError } = useCreatePost();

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

  const handleEdit = () => {
    onEdit(property.id);
  };

  const handleDelete = () => {
    onDelete(property.id);
  };

  const handlePost = async () => {
    if (window.confirm('Are you sure you want to post this estate? This will make it available for public viewing.')) {
      try {
        await createPost(property);
        alert('Estate posted successfully! It is now available for public viewing.');
      } catch (error) {
        alert(`Failed to post estate: ${error.message}`);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const imageUrl = property.imageUrl || property.image || 'https://via.placeholder.com/400x250/f8f9fa/6c757d?text=No+Image';

  return (
    <div 
      className="col-lg-6 col-xl-4"
      data-aos="fade-up"
      data-aos-delay={100 + index * 100}
      style={{ marginBottom: '2rem' }}
    >
      <div 
        className="manage-property-card"
        style={{ 
          backgroundColor: '#fff',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #f0f0f0',
          transition: 'all 0.3s ease',
          position: 'relative'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            backgroundColor: '#28a745',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: '600',
            zIndex: 2,
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
        >
          Active
        </div>

        <Link to={`/manage-property/${property.id}`} style={{ display: 'block', position: 'relative' }}>
          <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
            <img 
              src={imageUrl}
              alt={property.title || `Property #${property.id}`} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
            <div 
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                backgroundColor: 'rgba(0, 123, 255, 0.9)',
                color: 'white',
                padding: '6px 10px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: '500'
              }}
            >
              {property.type || getEstateTypeName(property.estateTypeId)}
            </div>
          </div>
        </Link>

        <div style={{ padding: '20px' }}>
          <div style={{ marginBottom: '15px' }}>
            <h4 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '1.1rem', 
              fontWeight: '600',
              color: '#2c3e50',
              lineHeight: '1.3'
            }}>
              <Link 
                to={`/manage-property/${property.id}`}
                style={{ 
                  textDecoration: 'none', 
                  color: 'inherit',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = '#007bff'}
                onMouseLeave={(e) => e.target.style.color = '#2c3e50'}
              >
                {property.title || `Property #${property.id}`}
              </Link>
            </h4>
            <p style={{ 
              margin: '0', 
              color: '#6c757d', 
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span className="icon-location" style={{ marginRight: '6px', fontSize: '0.9rem' }}></span>
              {property.location || property.address || 'Location not specified'}
            </p>
          </div>

          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '18px',
            padding: '12px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e9ecef'
          }}>
            {property.area && (
              <div style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ color: '#007bff', fontWeight: '600', fontSize: '1rem' }}>
                  {property.area}
                </div>
                <div style={{ color: '#6c757d', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  Sq Ft
                </div>
              </div>
            )}
            {property.bedrooms > 0 && (
              <div style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ color: '#007bff', fontWeight: '600', fontSize: '1rem' }}>
                  {property.bedrooms}
                </div>
                <div style={{ color: '#6c757d', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  Beds
                </div>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ color: '#007bff', fontWeight: '600', fontSize: '1rem' }}>
                  {property.bathrooms}
                </div>
                <div style={{ color: '#6c757d', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  Baths
                </div>
              </div>
            )}
          </div>

          <div style={{ 
            marginBottom: '18px',
            fontSize: '0.8rem',
            color: '#6c757d',
            display: 'flex',
            alignItems: 'center'
          }}>
            <span className="icon-calendar" style={{ marginRight: '6px' }}></span>
            Listed: {formatDate(property.createdAt)}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: showPostButton ? '1fr 1fr 1fr 1fr' : '1fr 1fr 1fr', gap: '8px' }}>
            <Link 
              to={`/manage-property/${property.id}`} 
              className="btn btn-outline-secondary btn-sm"
              style={{
                fontSize: '0.75rem',
                padding: '8px 6px',
                borderRadius: '6px',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <span className="icon-eye" style={{ fontSize: '0.8rem' }}></span>
            </Link>
            
            {showPostButton && (
              <button 
                className="btn btn-success btn-sm"
                onClick={handlePost}
                disabled={postLoading}
                title="Post this estate for public viewing"
                style={{
                  fontSize: '0.75rem',
                  padding: '8px 6px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  opacity: postLoading ? 0.6 : 1
                }}
              >
                {postLoading ? (
                  <span style={{ fontSize: '0.8rem' }}>⏳</span>
                ) : (
                  <span className="icon-upload" style={{ fontSize: '0.8rem' }}></span>
                )}
              </button>
            )}
            
            <button 
              className="btn btn-primary btn-sm"
              onClick={handleEdit}
              style={{
                fontSize: '0.75rem',
                padding: '8px 6px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <span className="icon-edit" style={{ fontSize: '0.8rem' }}></span>
            </button>
            <button 
              className="btn btn-outline-danger btn-sm"
              onClick={handleDelete}
              style={{
                fontSize: '0.75rem',
                padding: '8px 6px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <span className="icon-trash" style={{ fontSize: '0.8rem' }}></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagePropertyCard;
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PropertySelectionModal from './PropertySelectionModal';

const AgentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsLoggedIn(!!token);

    const fetchAgent = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/agents/${id}`);
        if (!response.ok) throw new Error('Agent not found');
        const data = await response.json();
        setAgent(data);
        setError(null);
      } catch (err) {
        setError('Failed to load agent details. Please try again.');
        setAgent(null);
      } finally {
        setLoading(false);
      }
    };

    const fetchReviews = async () => {
      try {
        setReviewsLoading(true);
        console.log(`=== Fetching reviews for agent ID: ${id} ===`);
        const response = await fetch(`/api/agents/${id}/reviews`);
        console.log('Reviews response status:', response.status);
        if (!response.ok) throw new Error('Reviews not found');
        const data = await response.json();
        console.log('Received reviews data:', data);
        console.log('Number of reviews:', data.length);
        setReviews(data);
      } catch (err) {
        console.error('Error fetching reviews:', err);
        setReviews([]);
      } finally {
        setReviewsLoading(false);
      }
    };

    if (id) {
      fetchAgent();
      fetchReviews();
    }
  }, [id]);

  const handleSelectAgent = () => {
    console.log('=== DEBUGGING SELECT AGENT (Detail Page) ===');
    const authToken = localStorage.getItem('authToken');
    const token = localStorage.getItem('token');
    
    console.log('authToken exists:', !!authToken);
    console.log('token exists:', !!token);
    console.log('isLoggedIn state:', isLoggedIn);
    console.log('All localStorage keys:', Object.keys(localStorage));
    
    if (!authToken) {
      console.log('No authToken found, redirecting to login');
      alert('Please login to select an agent.');
      navigate('/login');
      return;
    }

    console.log('Authentication passed, opening modal');
    setIsModalOpen(true);
  };

  const handleAssignAgent = async (propertyId, agentId) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/estates/assign-agent', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          estateId: propertyId,
          agentId: agentId
        })
      });

      if (!response.ok) {
        throw new Error('Failed to assign agent');
      }

      setIsModalOpen(false);
    } catch (error) {
      console.error('Error assigning agent:', error);
      throw error;
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleGoBack = () => {
    navigate('/agents');
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span 
          key={i} 
          className={`star ${i <= rating ? 'filled' : ''}`}
          style={{ 
            color: i <= rating ? '#ffd700' : '#e4e5e9',
            fontSize: '16px',
            marginRight: '2px'
          }}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  if (loading) {
    return (
      <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="loading-spinner">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading agent details...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !agent) {
    return (
      <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="error-message">
                <h3 className="text-danger mb-3">Agent Not Found</h3>
                <p className="text-muted mb-4">{error}</p>
                <button className="btn btn-primary" onClick={handleGoBack}>
                  Back to Agents
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row mb-4">
          <div className="col-12">
            <button 
              className="btn btn-outline-secondary"
              onClick={handleGoBack}
              data-aos="fade-right"
            >
              ← Back to Agents
            </button>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up">
          <div className="col-lg-4 col-md-5 mb-4">
            <div className="agent-profile-card text-center p-4" style={{
              backgroundColor: '#fff',
              borderRadius: '15px',
              border: '1px solid #e9ecef',
              boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
            }}>
              <div className="mb-4">
                <img 
                  src={agent.profilePicture || '/assets/images/person_1-min.jpg'} 
                  alt={agent.name}
                  className="img-fluid rounded-circle"
                  style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                />
              </div>
              
              <h2 className="text-primary mb-3">{agent.name}</h2>
              
              <div className="row mb-4">
                <div className="col-6">
                  <div className="stat-box p-3" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px' }}>
                    <h4 className="text-success mb-1">{agent.experienceYears || 0}</h4>
                    <small className="text-muted">Years Experience</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="stat-box p-3" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px' }}>
                    <h4 className="text-success mb-1">{agent.successfulSales || 0}</h4>
                    <small className="text-muted">Successful Sales</small>
                  </div>
                </div>
              </div>

              {reviews.length > 0 && (
                <div className="rating-summary mb-4 p-3" style={{ backgroundColor: '#fff3cd', borderRadius: '10px' }}>
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <span className="h4 text-warning me-2">{calculateAverageRating()}</span>
                    {renderStars(Math.round(calculateAverageRating()))}
                  </div>
                  <small className="text-muted">Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}</small>
                </div>
              )}

              <div className="d-flex justify-content-center">
                <button 
                  className="btn btn-primary btn-lg px-5 py-3"
                  onClick={handleSelectAgent}
                >
                  Select This Agent
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-8 col-md-7">
            <div className="agent-details p-4" style={{
              backgroundColor: '#fff',
              borderRadius: '15px',
              border: '1px solid #e9ecef',
              boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
              height: 'fit-content'
            }}>
              <h3 className="text-primary mb-4">About {agent.name}</h3>
              
              <div className="agent-bio mb-4">
                <p className="text-muted mb-0" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                  {agent.bio || 'Professional real estate agent committed to helping clients achieve their property goals with expertise and dedication.'}
                </p>
              </div>

              {agent.specialties && agent.specialties.length > 0 && (
                <div className="specialties mb-4">
                  <h5 className="mb-3">Specializations</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {agent.specialties.map((specialty, idx) => (
                      <span key={idx} className="badge bg-primary bg-opacity-10 text-primary px-3 py-2" style={{ fontSize: '14px', borderRadius: '20px' }}>
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="contact-info">
                <h5 className="mb-3">Contact Information</h5>
                <div className="contact-details">
                  {agent.email && (
                    <div className="mb-2">
                      <strong>Email:</strong> <a href={`mailto:${agent.email}`} className="text-primary">{agent.email}</a>
                    </div>
                  )}
                  {agent.phone && (
                    <div className="mb-2">
                      <strong>Phone:</strong> <a href={`tel:${agent.phone}`} className="text-primary">{agent.phone}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row" data-aos="fade-up" data-aos-delay="200">
          <div className="col-12">
            <div className="reviews-section p-4" style={{
              backgroundColor: '#fff',
              borderRadius: '15px',
              border: '1px solid #e9ecef',
              boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
            }}>
              <h3 className="text-primary mb-4">Client Reviews</h3>
              
              {reviewsLoading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading reviews...</span>
                  </div>
                </div>
              ) : reviews.length > 0 ? (
                <div className="reviews-list">
                  {reviews.map((review, index) => (
                    <div key={review.id || index} className="review-item mb-4 p-4" style={{
                      backgroundColor: '#f8f9fa',
                      borderRadius: '10px',
                      border: '1px solid #e9ecef'
                    }}>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h6 className="mb-1 text-dark">{review.reviewerName || review.reviewer?.name || 'Anonymous'}</h6>
                          <div className="d-flex align-items-center">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                      </div>
                      <p className="mb-0 text-muted" style={{ fontSize: '15px', lineHeight: '1.5' }}>
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-reviews text-center py-5">
                  <div className="mb-3">
                    <span style={{ fontSize: '3rem', color: '#dee2e6' }}>💬</span>
                  </div>
                  <h5 className="text-muted mb-2">No Reviews Yet</h5>
                  <p className="text-muted mb-0">Be the first to leave a review for this agent!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <PropertySelectionModal
        isOpen={isModalOpen}
        onClose={closeModal}
        selectedAgent={agent}
        onAssignAgent={handleAssignAgent}
      />

      <style jsx>{`
        .agent-profile-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12) !important;
        }
        
        .agent-details:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12) !important;
        }
        
        .reviews-section:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12) !important;
        }
        
        .review-item:hover {
          background-color: #e9ecef !important;
        }
        
        .stat-box {
          transition: all 0.3s ease;
        }
        
        .stat-box:hover {
          background-color: #e9ecef !important;
          transform: scale(1.05);
        }
        
        .star {
          transition: color 0.2s ease;
        }
      `}</style>
    </div>
  );
};

export default AgentDetailPage;
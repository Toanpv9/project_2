import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertySelectionModal from './PropertySelectionModal';

const AgentsPage = () => {
  const navigate = useNavigate();
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredAgents, setFilteredAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    console.log('AgentsPage - Token check:', !!token);
    setIsLoggedIn(!!token);

    const fetchAgents = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/agents');
        const data = await response.json();
        setAgents(data);
        setError(null);
      } catch (err) {
        setError('Failed to load agents. Please try again.');
        setAgents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
  }, []);

  useEffect(() => {
    setFilteredAgents(agents);
  }, [agents]);

  const handleSelectAgent = (agent) => {
    console.log('=== DEBUGGING SELECT AGENT ===');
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
    setSelectedAgent(agent);
    setIsModalOpen(true);
  };

  const handleViewProfile = (agent) => {
    navigate(`/agent/${agent.id}`);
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
      setSelectedAgent(null);
    } catch (error) {
      console.error('Error assigning agent:', error);
      throw error;
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAgent(null);
  };

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">Choose Your Agent</h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">
              Select a professional real estate agent to handle your property
            </p>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-6 col-md-6 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', border: '1px solid #e9ecef' }}>
              <h3 className="text-primary mb-2">{agents.length}</h3>
              <p className="mb-0 text-muted">Total Agents</p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', border: '1px solid #e9ecef' }}>
              <h3 className="text-success mb-2">{filteredAgents.length}</h3>
              <p className="mb-0 text-muted">Available Agents</p>
            </div>
          </div>
        </div>

        {loading && (
          <div className="row">
            <div className="col-12 text-center">
              <div className="loading-spinner">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading available agents...</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="row">
            <div className="col-12 text-center">
              <div className="error-message">
                <h3 className="text-danger mb-3">Error Loading Agents</h3>
                <p className="text-muted mb-4">{error}</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="row" style={{ marginTop: '2rem' }}>
            {filteredAgents.length > 0 ? (
              filteredAgents.map((agent, index) => (
                <div key={agent.id} className="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div 
                    className="agent-card h-100 clickable-card" 
                    style={{ 
                      backgroundColor: '#fff', 
                      borderRadius: '10px', 
                      border: '1px solid #e9ecef',
                      padding: '2rem',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      cursor: 'pointer'
                    }}
                    onClick={() => handleViewProfile(agent)}
                  >
                    <div className="text-center">
                      <div className="mb-3">
                        <img 
                          src={agent.profilePicture || '/assets/images/person_1-min.jpg'} 
                          alt={agent.name}
                          className="img-fluid rounded-circle"
                          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        />
                      </div>
                      
                      <h4 className="text-primary mb-2">{agent.name}</h4>
                      
                      <div className="row mb-3">
                        <div className="col-6">
                          <div className="text-center">
                            <h5 className="text-success mb-1">{agent.experienceYears || 0}</h5>
                            <small className="text-muted">Years Exp.</small>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="text-center">
                            <h5 className="text-success mb-1">{agent.successfulSales || 0}</h5>
                            <small className="text-muted">Sales</small>
                          </div>
                        </div>
                      </div>

                      <p className="text-black-50 mb-3" style={{ fontSize: '14px', minHeight: '60px' }}>
                        {agent.bio && agent.bio.length > 100 
                          ? `${agent.bio.substring(0, 100)}...` 
                          : agent.bio || 'Professional real estate agent ready to help you.'}
                      </p>

                      {agent.specialties && agent.specialties.length > 0 && (
                        <div className="mb-3">
                          <div className="d-flex flex-wrap gap-1 justify-content-center">
                            {agent.specialties.slice(0, 2).map((specialty, idx) => (
                              <span key={idx} className="badge bg-primary bg-opacity-10 text-primary" style={{ fontSize: '11px' }}>
                                {specialty}
                              </span>
                            ))}
                            {agent.specialties.length > 2 && (
                              <span className="badge bg-secondary bg-opacity-10 text-secondary" style={{ fontSize: '11px' }}>
                                +{agent.specialties.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="d-flex gap-2 justify-content-center">
                        <button 
                          className="btn btn-outline-primary py-2 px-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewProfile(agent);
                          }}
                        >
                          View Profile
                        </button>
                        <button 
                          className="btn btn-primary py-2 px-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectAgent(agent);
                          }}
                        >
                          Select Agent
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="no-properties-found" style={{ padding: '4rem 2rem' }}>
                  <div className="mb-4">
                    <span className="icon-person" style={{ fontSize: '4rem', color: '#dee2e6' }}></span>
                  </div>
                  <h3 className="text-muted mb-3">No Agents Found</h3>
                  <p className="text-black-50 mb-4">
                    No agents are currently available. Please try again later.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <PropertySelectionModal
        isOpen={isModalOpen}
        onClose={closeModal}
        selectedAgent={selectedAgent}
        onAssignAgent={handleAssignAgent}
      />

      <style jsx>{`
        .agent-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15) !important;
        }
        
        .clickable-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15) !important;
        }
        
        .badge {
          font-size: 0.7rem;
          padding: 0.25rem 0.5rem;
        }
      `}</style>
    </div>
  );
};

export default AgentsPage;
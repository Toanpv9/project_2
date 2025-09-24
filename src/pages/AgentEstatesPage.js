import React, { useState, useEffect } from 'react';
import ManagePropertyCard from '../components/ManagePropertyCard';
import useAgentEstates from '../hooks/useAgentEstates';

const AgentEstatesPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [filteredEstates, setFilteredEstates] = useState([]);
  
  const { estates, loading, error, deleteEstate, updateEstate } = useAgentEstates();

  const propertyTypes = [
    { value: 'all', label: 'All Properties' },
    { value: 1, label: 'Apartment' },
    { value: 2, label: 'House' },
    { value: 3, label: 'Studio' },
    { value: 4, label: 'Office' },
    { value: 5, label: 'Land' },
    { value: 6, label: 'Shop House' }
  ];

  useEffect(() => {
    console.log('Filter effect - selectedFilter:', selectedFilter);
    console.log('Filter effect - estates:', estates);
    
    let filtered = estates;
    
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(estate => {
        const typeId = estate.estateTypeId;
        return typeId === selectedFilter;
      });
    }
    
    console.log('Filtered result:', filtered);
    setFilteredEstates(filtered);
  }, [selectedFilter, estates]);

  const handleFilterChange = (filterValue) => {
    setSelectedFilter(filterValue);
  };

  const handleEstateDelete = async (estateId) => {
    if (window.confirm('Are you sure you want to remove this estate from your assignments?')) {
      try {
        await deleteEstate(estateId);
        alert('Estate removed successfully.');
      } catch (error) {
        alert('Failed to remove estate. Please try again.');
      }
    }
  };

  const handleEstateEdit = (estateId) => {
    window.location.href = `/agent/edit-estate/${estateId}`;
  };

  // Calculate stats
  const activeEstates = estates.filter(estate => estate.status === 'active').length;
  const pendingEstates = estates.filter(estate => estate.status === 'pending').length;

  return (
    <div className="section" style={{ paddingTop: 160, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">Assigned Estates</h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">
              Manage all estates assigned to you as an agent
            </p>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-4 col-md-4 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', border: '1px solid #e9ecef' }}>
              <h3 className="text-primary mb-2">{estates.length}</h3>
              <p className="mb-0 text-muted">Total Assigned</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#e8f5e8', borderRadius: '10px', border: '1px solid #c3e6c3' }}>
              <h3 className="text-success mb-2">{activeEstates}</h3>
              <p className="mb-0 text-muted">Active</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#fff3cd', borderRadius: '10px', border: '1px solid #ffeaa7' }}>
              <h3 className="text-warning mb-2">{pendingEstates}</h3>
              <p className="mb-0 text-muted">Pending</p>
            </div>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-12">
            <div className="property-filter-wrap" data-aos="fade-up" data-aos-delay="200">
              <div className="row justify-content-center mb-4">
                <div className="col-lg-10">
                  <h6 className="text-muted mb-3 text-center">Filter by Property Type</h6>
                  <div className="filter-tabs d-flex flex-wrap justify-content-center gap-2">
                    {propertyTypes.map((type) => (
                      <button
                        key={type.value}
                        className={`btn filter-btn ${selectedFilter === type.value ? 'active' : ''}`}
                        onClick={() => handleFilterChange(type.value)}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-12">
            <div className="results-summary text-center" style={{ padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
              <p className="mb-0 text-muted">
                Showing <strong>{filteredEstates.length}</strong> of <strong>{estates.length}</strong> assigned estates
              </p>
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
                <p className="mt-3 text-muted">Loading assigned estates...</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="row">
            <div className="col-12 text-center">
              <div className="error-message">
                <h3 className="text-danger mb-3">Error Loading Estates</h3>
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
            {filteredEstates.length > 0 ? (
              filteredEstates.map((estate, index) => (
                <ManagePropertyCard
                  key={estate.id}
                  property={estate}
                  index={index}
                  onEdit={handleEstateEdit}
                  onDelete={handleEstateDelete}
                  showPostButton={true}  
                />
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="no-properties-found" style={{ padding: '4rem 2rem' }}>
                  <div className="mb-4">
                    <span className="icon-briefcase" style={{ fontSize: '4rem', color: '#dee2e6' }}></span>
                  </div>
                  <h3 className="text-muted mb-3">No Estates Found</h3>
                  <p className="text-black-50 mb-4">
                    {selectedFilter === 'all'
                      ? "You don't have any estates assigned to you yet. Contact your admin for estate assignments."
                      : "No estates match your current filter. Try selecting a different property type."
                    }
                  </p>
                  {selectedFilter !== 'all' ? (
                    <button 
                      className="btn btn-outline-primary py-2 px-4 me-3"
                      onClick={() => setSelectedFilter('all')}
                    >
                      Clear Filter
                    </button>
                  ) : null}
                  <a href="/agent/dashboard" className="btn btn-primary py-2 px-4">
                    Go to Dashboard
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {filteredEstates.length > 0 && (
          <div className="row mt-5">
            <div className="col-12 text-center">
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a href="/agent/dashboard" className="btn btn-outline-primary py-2 px-4">
                  <span className="icon-dashboard me-2"></span>
                  Agent Dashboard
                </a>
                <a href="/agent/reports" className="btn btn-outline-secondary py-2 px-4">
                  <span className="icon-chart me-2"></span>
                  View Reports
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .filter-btn {
          border: 1px solid #dee2e6;
          background: white;
          color: #6c757d;
          padding: 8px 16px;
          border-radius: 20px;
          transition: all 0.3s ease;
          font-size: 0.875rem;
        }
        
        .filter-btn:hover {
          border-color: #007bff;
          color: #007bff;
          background: #f8f9fa;
        }
        
        .filter-btn.active {
          background: #007bff;
          color: white;
          border-color: #007bff;
        }
        
        .stats-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .stats-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export default AgentEstatesPage;
import React, { useState, useEffect } from 'react';
import ManagePropertyCard from '../components/ManagePropertyCard';
import useMyProperties from '../hooks/useMyProperties';

const MyPropertiesPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [filteredProperties, setFilteredProperties] = useState([]);
  
  const { properties, loading, error, deleteProperty, updateProperty } = useMyProperties();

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
    console.log('Filter effect - properties:', properties);
    if (selectedFilter === 'all') {
      setFilteredProperties(properties);
    } else {
      const filtered = properties.filter(property => {
        const typeId = property.estateTypeId;
        console.log('Property:', property.title || `Post #${property.id}`, 'typeId:', typeId, 'filter:', selectedFilter);
        return typeId === selectedFilter;
      });
      console.log('Filtered result:', filtered);
      setFilteredProperties(filtered);
    }
  }, [selectedFilter, properties]);

  const handleFilterChange = (filterValue) => {
    setSelectedFilter(filterValue);
  };

  const handlePropertyDelete = async (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await deleteProperty(propertyId);
        alert('Property deleted successfully.');
      } catch (error) {
        alert('Failed to delete property. Please try again.');
      }
    }
  };

  const handlePropertyEdit = (propertyId) => {
    window.location.href = `/edit-property/${propertyId}`;
  };

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">My Properties</h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">
              Manage and monitor all your listed properties in one place
            </p>
          </div>
        </div>

        <div className="row mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-6 col-md-6 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', border: '1px solid #e9ecef' }}>
              <h3 className="text-primary mb-2">{properties.length}</h3>
              <p className="mb-0 text-muted">Total Properties</p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 mb-4">
            <div className="stats-card text-center p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px', border: '1px solid #e9ecef' }}>
              <h3 className="text-success mb-2">{filteredProperties.length}</h3>
              <p className="mb-0 text-muted">Filtered Results</p>
            </div>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-12">
            <div className="property-filter-wrap" data-aos="fade-up" data-aos-delay="200">
              <div className="row justify-content-center">
                <div className="col-lg-10">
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



        {loading && (
          <div className="row">
            <div className="col-12 text-center">
              <div className="loading-spinner">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading your properties...</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="row">
            <div className="col-12 text-center">
              <div className="error-message">
                <h3 className="text-danger mb-3">Error Loading Properties</h3>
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
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property, index) => (
                <ManagePropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                  onEdit={handlePropertyEdit}
                  onDelete={handlePropertyDelete}
                />
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="no-properties-found" style={{ padding: '4rem 2rem' }}>
                  <div className="mb-4">
                    <span className="icon-home2" style={{ fontSize: '4rem', color: '#dee2e6' }}></span>
                  </div>
                  <h3 className="text-muted mb-3">No Properties Found</h3>
                  <p className="text-black-50 mb-4">
                    {selectedFilter === 'all' 
                      ? "You haven't listed any properties yet. Start by adding your first property!"
                      : "No properties match your current filter. Try selecting a different property type."
                    }
                  </p>
                  <a href="/sell-property" className="btn btn-primary py-3 px-4">
                    Add New Property
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {filteredProperties.length > 0 && (
          <div className="row mt-5">
            <div className="col-12 text-center">
              <a href="/sell-property" className="btn btn-primary py-3 px-5">
                <span className="icon-plus me-2"></span>
                Add New Property
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPropertiesPage;
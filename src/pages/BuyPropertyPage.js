import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import useProperties from '../hooks/useProperties';

const BuyPropertyPage = () => {
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  
  const [selectedProvinceId, setSelectedProvinceId] = useState('');
  const [selectedWardId, setSelectedWardId] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState('');
  
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  
  const [areaRange, setAreaRange] = useState({ min: '', max: '' });
  
  const [provinces, setProvinces] = useState([]);
  const [wards, setWards] = useState([]);
  const [addresses, setAddresses] = useState([]);
  
  const [filteredProperties, setFilteredProperties] = useState([]);
  
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  const { properties, loading, error, addToFavorites, searchProperties } = useProperties();

  const propertyTypes = [
    { value: 'all', label: 'All Properties' },
    { value: 1, label: 'Apartment' },
    { value: 2, label: 'House' },
    { value: 3, label: 'Studio' },
    { value: 4, label: 'Office' },
    { value: 5, label: 'Land' },
    { value: 6, label: 'Shop House' }
  ];

  const priceRanges = [
    { value: 'all', label: 'Any Price', min: null, max: null },
    { value: 'under-300k', label: 'Under $300K', min: null, max: 300000 },
    { value: '300k-500k', label: '$300K - $500K', min: 300000, max: 500000 },
    { value: '500k-750k', label: '$500K - $750K', min: 500000, max: 750000 },
    { value: '750k-1m', label: '$750K - $1M', min: 750000, max: 1000000 },
    { value: 'over-1m', label: 'Over $1M', min: 1000000, max: null },
  ];

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';
  const api = (path, options = {}) => fetch(`${API_BASE}${path}`, options);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    
    const getJsonSafe = (path) => api(path, { 
      headers: token ? { 'Authorization': `Bearer ${token}` } : {} 
    })
    .then(async r => {
      const text = await r.text();
      if (!r.ok) throw new Error(`HTTP ${r.status} — ${text?.slice(0,200)}`);
      try { return JSON.parse(text); } catch (e) {
        console.error(`${path} returned invalid JSON:`, text);
        throw e;
      }
    });

    getJsonSafe('/api/estates/provinces')
      .then(d => setProvinces(normalize(d)))
      .catch(err => {
        console.error('provinces failed', err);
        setProvinces([]);
      });
  }, []);

  useEffect(() => {
    if (!selectedProvinceId) {
      setWards([]);
      setSelectedWardId('');
      setAddresses([]);
      setSelectedAddressId('');
      return;
    }

    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    
    api(`/api/estates/wards?provinceId=${selectedProvinceId}`, { 
      headers: token ? { 'Authorization': `Bearer ${token}` } : {} 
    })
    .then(async r => {
      const t = await r.text();
      if (!r.ok) throw new Error(`HTTP ${r.status} — ${t?.slice(0,200)}`);
      try { return JSON.parse(t); } catch(e) { 
        console.error('wards invalid JSON:', t); 
        throw e; 
      }
    })
    .then(d => setWards(normalize(d)))
    .catch(err => {
      console.error('wards failed', err);
      setWards([]);
    });
  }, [selectedProvinceId]);

  useEffect(() => {
    if (!selectedWardId) {
      setAddresses([]);
      setSelectedAddressId('');
      return;
    }

    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    
    api(`/api/estates/addresses?wardId=${selectedWardId}`, { 
      headers: token ? { 'Authorization': `Bearer ${token}` } : {} 
    })
    .then(async r => {
      const t = await r.text();
      if (!r.ok) throw new Error(`HTTP ${r.status} — ${t?.slice(0,200)}`);
      try { return JSON.parse(t); } catch(e) { 
        console.error('addresses invalid JSON:', t); 
        throw e; 
      }
    })
    .then(d => setAddresses(normalize(d)))
    .catch(err => {
      console.error('addresses failed', err);
      setAddresses([]);
    });
  }, [selectedWardId]);

  useEffect(() => {
    const applyFilters = async () => {
      const searchParams = {
        estateTypeId: selectedPropertyType === 'all' ? null : selectedPropertyType,
        provinceId: selectedProvinceId || null,
        wardId: selectedWardId || null,
        minPrice: priceRange.min === '' ? null : Number(priceRange.min),
        maxPrice: priceRange.max === '' ? null : Number(priceRange.max),
      };

      console.log('Search params:', searchParams);

      try {
        let searchResults;
        
        const hasBackendFilters = searchParams.estateTypeId || 
                                 searchParams.provinceId || 
                                 searchParams.wardId || 
                                 searchParams.minPrice || 
                                 searchParams.maxPrice;

        if (hasBackendFilters) {
          searchResults = await searchProperties(searchParams);
        } else {
          searchResults = properties;
        }

        let filtered = searchResults;
        if (areaRange.min !== '' || areaRange.max !== '') {
          filtered = searchResults.filter(property => {
            const area = property.area;
            const minArea = areaRange.min === '' ? 0 : Number(areaRange.min);
            const maxArea = areaRange.max === '' ? Infinity : Number(areaRange.max);
            return area >= minArea && area <= maxArea;
          });
        }

        console.log('Filter results:', {
          originalCount: properties.length,
          searchResultsCount: searchResults.length,
          finalFilteredCount: filtered.length,
          appliedFilters: searchParams
        });

        setFilteredProperties(filtered);
      } catch (error) {
        console.error('Error applying filters:', error);
        setFilteredProperties(properties);
      }
    };

    applyFilters();
  }, [
    properties,
    selectedPropertyType, 
    priceRange, 
    areaRange,
    selectedProvinceId,
    selectedWardId,
    selectedAddressId,
    searchProperties
  ]);

  const handlePropertyTypeFilter = (filterValue) => {
    setSelectedPropertyType(filterValue);
  };

  const handlePriceRangeSelect = (range) => {
    setPriceRange({
      min: range.min || '',
      max: range.max || ''
    });
  };

  const clearAllFilters = () => {
    setSelectedPropertyType('all');
    setSelectedProvinceId('');
    setSelectedWardId('');
    setSelectedAddressId('');
    setPriceRange({ min: '', max: '' });
    setAreaRange({ min: '', max: '' });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedPropertyType !== 'all') count++;
    if (selectedProvinceId) count++;
    if (selectedWardId) count++;
    if (selectedAddressId) count++;
    if (priceRange.min !== '' || priceRange.max !== '') count++;
    if (areaRange.min !== '' || areaRange.max !== '') count++;
    return count;
  };

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">
              Find Your Perfect Property
            </h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">
              Discover amazing properties that match your lifestyle and budget
            </p>
          </div>
        </div>

        <div className="filters-section mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="row">
            <div className="col-12">
              <div className="filters-container">
                <div className="filter-group mb-4">
                  <label className="filter-label">Property Type</label>
                  <div className="filter-tabs d-flex flex-wrap gap-2">
                    {propertyTypes.map((type) => (
                      <button
                        key={type.value}
                        className={`btn filter-btn ${selectedPropertyType === type.value ? 'active' : ''}`}
                        onClick={() => handlePropertyTypeFilter(type.value)}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="advanced-filters-toggle mb-4">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  >
                    <span className="me-2">🔍</span>
                    Advanced Filters
                    {getActiveFiltersCount() > 0 && (
                      <span className="badge bg-primary ms-2">{getActiveFiltersCount()}</span>
                    )}
                    <span className={`ms-2 ${showAdvancedFilters ? 'rotate-180' : ''}`}>▼</span>
                  </button>
                  {getActiveFiltersCount() > 0 && (
                    <button
                      className="btn btn-outline-secondary ms-2"
                      onClick={clearAllFilters}
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {showAdvancedFilters && (
                  <div className="advanced-filters-panel">
                    <div className="row">
                      <div className="col-lg-6 mb-4">
                        <div className="filter-section">
                          <h6 className="filter-section-title">📍 Location</h6>
                          <div className="row">
                            <div className="col-12 mb-3">
                              <label className="form-label">Province</label>
                              <select
                                className="form-select"
                                value={selectedProvinceId}
                                onChange={(e) => setSelectedProvinceId(e.target.value)}
                              >
                                <option value="">All Provinces</option>
                                {provinces.map(province => (
                                  <option key={province.id} value={province.id}>
                                    {province.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="col-12 mb-3">
                              <label className="form-label">Ward</label>
                              <select
                                className="form-select"
                                value={selectedWardId}
                                onChange={(e) => setSelectedWardId(e.target.value)}
                                disabled={!selectedProvinceId}
                              >
                                <option value="">All Wards</option>
                                {wards.map(ward => (
                                  <option key={ward.id} value={ward.id}>
                                    {ward.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="col-12 mb-3">
                              <label className="form-label">Address</label>
                              <select
                                className="form-select"
                                value={selectedAddressId}
                                onChange={(e) => setSelectedAddressId(e.target.value)}
                                disabled={!selectedWardId}
                              >
                                <option value="">All Addresses</option>
                                {addresses.map(address => (
                                  <option key={address.id} value={address.id}>
                                    {address.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-6 mb-4">
                        <div className="filter-section">
                          <h6 className="filter-section-title">💰 Price & Area</h6>
                          
                          <div className="mb-3">
                            <label className="form-label">Price Range</label>
                            <div className="price-range-buttons">
                              {priceRanges.map(range => (
                                <button
                                  key={range.value}
                                  type="button"
                                  className={`btn btn-sm ${
                                    (priceRange.min === (range.min || '')) && 
                                    (priceRange.max === (range.max || ''))
                                      ? 'btn-primary' 
                                      : 'btn-outline-secondary'
                                  } me-1 mb-1`}
                                  onClick={() => handlePriceRangeSelect(range)}
                                >
                                  {range.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="row mb-3">
                            <div className="col-6">
                              <label className="form-label">Min Price ($)</label>
                              <input
                                type="number"
                                className="form-control"
                                placeholder="0"
                                value={priceRange.min}
                                onChange={(e) => setPriceRange(prev => ({
                                  ...prev,
                                  min: e.target.value
                                }))}
                              />
                            </div>
                            <div className="col-6">
                              <label className="form-label">Max Price ($)</label>
                              <input
                                type="number"
                                className="form-control"
                                placeholder="No limit"
                                value={priceRange.max}
                                onChange={(e) => setPriceRange(prev => ({
                                  ...prev,
                                  max: e.target.value
                                }))}
                              />
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-6">
                              <label className="form-label">Min Area (sq ft)</label>
                              <input
                                type="number"
                                className="form-control"
                                placeholder="0"
                                value={areaRange.min}
                                onChange={(e) => setAreaRange(prev => ({
                                  ...prev,
                                  min: e.target.value
                                }))}
                              />
                            </div>
                            <div className="col-6">
                              <label className="form-label">Max Area (sq ft)</label>
                              <input
                                type="number"
                                className="form-control"
                                placeholder="No limit"
                                value={areaRange.max}
                                onChange={(e) => setAreaRange(prev => ({
                                  ...prev,
                                  max: e.target.value
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {!loading && !error && (
          <div className="results-summary mb-4">
            <p className="text-muted">
              Showing {filteredProperties.length} of {properties.length} properties
              {getActiveFiltersCount() > 0 && (
                <span className="ms-2">
                  with {getActiveFiltersCount()} filter{getActiveFiltersCount() !== 1 ? 's' : ''} applied
                </span>
              )}
            </p>
          </div>
        )}

        {loading && (
          <div className="row">
            <div className="col-12 text-center">
              <div className="loading-spinner">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading properties...</p>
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
          <div className="row">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                  onFavoriteClick={addToFavorites}
                />
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="no-properties-found">
                  <div className="mb-4" style={{ fontSize: '4rem', opacity: 0.3 }}>
                    🏠
                  </div>
                  <h3 className="text-muted mb-3">No Properties Found</h3>
                  <p className="text-black-50 mb-4">
                    No properties match your current filters. Try adjusting your search criteria.
                  </p>
                  {getActiveFiltersCount() > 0 && (
                    <button
                      className="btn btn-primary"
                      onClick={clearAllFilters}
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {filteredProperties.length > 0 && (
          <div className="row mt-5">
            <div className="col-12 text-center">
              <button className="btn btn-outline-primary py-3 px-5">
                Load More Properties
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .filters-container {
          background: white;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
        }

        .filter-label {
          font-weight: 600;
          color: #333;
          margin-bottom: 12px;
          display: block;
        }

        .filter-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .filter-btn {
          padding: 10px 18px;
          border: 2px solid #e2e8f0;
          background: white;
          color: #64748b;
          border-radius: 25px;
          font-weight: 500;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .filter-btn:hover {
          border-color: #3b82f6;
          color: #3b82f6;
          transform: translateY(-1px);
        }

        .filter-btn.active {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        .advanced-filters-panel {
          background: #f8fafc;
          border-radius: 12px;
          padding: 25px;
          margin-top: 20px;
          border: 1px solid #e2e8f0;
        }

        .filter-section {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          height: 100%;
        }

        .filter-section-title {
          color: #1e293b;
          font-weight: 700;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e2e8f0;
        }

        .price-range-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 15px;
        }

        .results-summary {
          text-align: center;
          padding: 15px;
          background: #f1f5f9;
          border-radius: 8px;
          margin-bottom: 30px;
        }

        .rotate-180 {
          transform: rotate(180deg);
          transition: transform 0.3s ease;
        }

        .no-properties-found {
          padding: 60px 20px;
        }

        @media (max-width: 768px) {
          .filters-container {
            padding: 20px;
          }
          
          .advanced-filters-panel {
            padding: 20px;
          }
          
          .filter-section {
            padding: 15px;
          }
          
          .filter-btn {
            padding: 8px 14px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default BuyPropertyPage;